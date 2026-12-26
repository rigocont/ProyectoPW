import { test, expect, signIn } from '../support/app';

function appUser(): string {
  const user = process.env.AQUA_APP_USER;
  if (!user) {
    throw new Error('AQUA_APP_USER is not set');
  }
  return user;
}

test.describe('KAN-4 corporate sign-in and sign-out', () => {
  test('SC-1 Visitor opens the sign-in page from the landing page @KAN-4', async ({ page }) => {
    await page.goto('');
    await page.getByRole('banner').getByRole('link', { name: 'Sign in', exact: true }).click();

    await expect(page.getByRole('heading', { name: 'Sign in to Wellbeing Hub' })).toBeVisible();
    await expect(
      page.getByRole('button', { name: 'Sign in with your corporate account' }),
    ).toBeVisible();
    await expect(page.getByText('Demo mode: corporate sign-in is simulated.')).toBeVisible();
  });

  test('SC-2 Employee signs in as Ana Torres @KAN-4', async ({ page }) => {
    await page.goto('login');
    await page.getByRole('button', { name: 'Sign in with your corporate account' }).click();
    await page.getByText('Ana Torres', { exact: true }).click();
    await page.getByRole('button', { name: 'Continue' }).click();

    await expect(page.getByRole('heading', { name: 'Hi Ana' })).toBeVisible();
    const account = page.getByRole('button', { name: /Ana Torres/ });
    await expect(account).toBeVisible();
    await expect(account).toContainText('Ana Torres');
    await expect(account).toContainText('Employee');
  });

  test('SC-3 Admin signs in as Luis Ramírez @KAN-4', async ({ page }) => {
    await page.goto('login');
    await page.getByRole('button', { name: 'Sign in with your corporate account' }).click();
    await page.getByText('Luis Ramírez', { exact: true }).click();
    await page.getByRole('button', { name: 'Continue' }).click();

    const account = page.getByRole('button', { name: /Luis Ramírez/ });
    await expect(account).toBeVisible();
    await expect(account).toContainText('Admin');
  });

  test('SC-4 Signed-in user signs out @KAN-4', async ({ page }) => {
    await signIn(page);
    await page.getByRole('button', { name: new RegExp(appUser()) }).click();
    await page
      .getByRole('menuitem', { name: 'Sign out' })
      .or(page.getByRole('button', { name: 'Sign out' }))
      .or(page.getByRole('link', { name: 'Sign out' }))
      .click();

    await expect(page.getByRole('heading', { name: 'Sign in to Wellbeing Hub' })).toBeVisible();
    await expect(page.getByText('You have signed out.')).toBeVisible();
  });

  test('SC-5 Signed-out visitor is redirected to sign in and returned to Nutrition @KAN-4', async ({
    page,
  }) => {
    const user = appUser();
    await page.goto('nutrition');

    await expect(page.getByRole('heading', { name: 'Sign in to Wellbeing Hub' })).toBeVisible();

    await page.getByRole('button', { name: 'Sign in with your corporate account' }).click();
    await page.getByText(user, { exact: true }).click();
    await page.getByRole('button', { name: 'Continue' }).click();

    await expect(page.getByRole('heading', { name: 'Nutrition' })).toBeVisible();
  });
});
