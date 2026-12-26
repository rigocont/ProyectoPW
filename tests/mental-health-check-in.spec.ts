import { test, expect, signIn } from '../support/app';
import type { Page } from '@playwright/test';

const USER = 'Ana Torres';
const MOOD = 'Good';
const FACTOR = 'Family';
const NOTE = 'AQUA Automated text';

async function openMentalHealth(page: Page): Promise<void> {
  await page.getByRole('link', { name: 'Mental health' }).first().click();
  await expect(page.getByRole('heading', { name: 'Mental health' }).first()).toBeVisible();
  await expect(page.getByText('How are you feeling today?')).toBeVisible();
}

async function saveCheckIn(page: Page): Promise<void> {
  await page
    .getByRole('radio', { name: MOOD })
    .or(page.getByRole('button', { name: MOOD, exact: true }))
    .first()
    .click();
  await page
    .getByRole('checkbox', { name: FACTOR })
    .or(page.getByRole('radio', { name: FACTOR }))
    .or(page.getByRole('button', { name: FACTOR, exact: true }))
    .first()
    .click();
  await page.getByLabel('Note (optional)').fill(NOTE);
  await page.getByRole('button', { name: 'Save check-in' }).click();
  await expect(page.getByText('Check-in saved')).toBeVisible();
}

test.describe('KAN-20 daily mental health check-in', () => {
  test('SC-1 Employee signs in as Ana Torres and lands on the home page @KAN-20', async ({
    page,
  }) => {
    await page.goto('login');
    await page.getByRole('button', { name: 'Sign in with your corporate account' }).click();
    await page.getByText(USER, { exact: true }).click();
    await page.getByRole('button', { name: 'Continue' }).click();

    await expect(page.getByRole('heading', { name: 'Hi Ana' })).toBeVisible();
  });

  test('SC-2 Employee opens the Mental health page and sees the Check-in tab @KAN-20', async ({
    page,
  }) => {
    await signIn(page, USER);
    await expect(page.getByRole('heading', { name: 'Hi Ana' })).toBeVisible();

    await page.getByRole('link', { name: 'Mental health' }).first().click();

    await expect(page.getByRole('heading', { name: 'Mental health' }).first()).toBeVisible();
    // The app draws its section tabs as links in a navigation bar, not with the "tab" role.
    await expect(
      page.getByRole('navigation', { name: 'Mental health' }).getByRole('link', { name: 'Check-in' }),
    ).toBeVisible();
    await expect(page.getByText('How are you feeling today?')).toBeVisible();
  });

  test('SC-3 Employee saves a daily check-in @KAN-20', async ({ page }) => {
    await signIn(page, USER);
    await openMentalHealth(page);

    await expect(page.getByText("What's affecting it? (optional)")).toBeVisible();
    await saveCheckIn(page);
  });

  test('SC-4 Saved check-in is reflected on the page and in recent check-ins @KAN-20', async ({
    page,
  }) => {
    await signIn(page, USER);
    await openMentalHealth(page);
    await saveCheckIn(page);

    await expect(page.getByText(/feeling good today/i).first()).toBeVisible();

    const entry = page
      .getByRole('region', { name: 'Recent check-ins' })
      .getByRole('listitem')
      .filter({ hasText: NOTE });
    await expect(entry).toHaveCount(1);
    await expect(entry).toContainText(MOOD);
    await expect(entry).toContainText(FACTOR);
    await expect(entry).toContainText(NOTE);
  });
});
