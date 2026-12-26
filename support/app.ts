import { readFileSync } from "node:fs";
import { test as base, expect, type Page } from "@playwright/test";
import { DEFECTS } from "./defects";

export { expect };

const CONFIG = new URL("./seeded-defects.json", import.meta.url);

/** The id of the seeded defect that is switched on, or null. Read at the start of each test. */
export function activeDefect(): string | null {
  const parsed = JSON.parse(readFileSync(CONFIG, "utf8")) as { active?: string | null };
  return parsed.active ?? null;
}

/**
 * `test` for this app. It adds nothing to the tests' own logic: when a seeded defect is
 * switched on in support/seeded-defects.json it is applied to every page of the test.
 */
export const test = base.extend<{ seededDefect: void }>({
  seededDefect: [
    async ({ context }, use) => {
      const id = activeDefect();
      const defect = DEFECTS.find((candidate) => candidate.id === id);
      if (defect) {
        await context.addInitScript(`(() => {
          const rewrite = ${defect.rewrite};
          const original = window.fetch.bind(window);
          window.fetch = async (input, init) => {
            const raw = typeof input === "string" ? input : input instanceof URL ? input.href : input.url;
            // Same method, headers and credentials as the app's own call, with another URL.
            const forward = (target) =>
              original(input instanceof Request ? new Request(target, input) : target, init);
            const replaced = await rewrite(new URL(raw, location.href), forward);
            return replaced ?? original(input, init);
          };
        })();`);
      }
      await use();
    },
    { auto: true },
  ],
});

/**
 * Signs in through the app's simulated corporate sign-in. There is no password: the test user
 * is picked by its display name: the one passed in, or else AQUA_APP_USER (for example
 * "Luis Ramírez").
 */
export async function signIn(page: Page, user = process.env.AQUA_APP_USER): Promise<void> {
  if (!user) {
    throw new Error("AQUA_APP_USER is not set");
  }
  await page.goto("login");
  await page.getByRole("button", { name: "Sign in with your corporate account" }).click();
  await page.getByText(user, { exact: true }).click();
  await page.getByRole("button", { name: "Continue" }).click();
  await expect(page.getByRole("button", { name: new RegExp(user) })).toBeVisible();
}
