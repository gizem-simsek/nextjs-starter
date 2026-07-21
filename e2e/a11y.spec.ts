import AxeBuilder from "@axe-core/playwright";
import { expect, test, type Page } from "@playwright/test";

import { SITE_NAME } from "../src/lib/site";

/**
 * Full-page axe scans (WCAG 2.x A + AA) — catches what component-level
 * jest-axe cannot: landmark structure, heading order, color contrast,
 * and cross-component composition.
 */
function makeAxe(page: Page) {
  return new AxeBuilder({ page }).withTags([
    "wcag2a",
    "wcag2aa",
    "wcag21a",
    "wcag21aa",
  ]);
}

test.describe("home page", () => {
  test("has no accessibility violations", async ({ page }) => {
    await page.goto("/");
    await expect(page.getByRole("heading", { name: SITE_NAME })).toBeVisible();

    const results = await makeAxe(page).analyze();
    expect(results.violations).toEqual([]);
  });

  test("has no violations in dark mode", async ({ page }) => {
    await page.emulateMedia({ colorScheme: "dark" });
    await page.goto("/");
    await expect(page.locator("html")).toHaveClass(/dark/);

    const results = await makeAxe(page).analyze();
    expect(results.violations).toEqual([]);
  });
});

test.describe("contact page", () => {
  test("has no accessibility violations", async ({ page }) => {
    await page.goto("/contact");
    await expect(
      page.getByRole("heading", { name: "Contact form" }),
    ).toBeVisible();

    const results = await makeAxe(page).analyze();
    expect(results.violations).toEqual([]);
  });

  test("has no violations with validation errors shown", async ({ page }) => {
    await page.goto("/contact");

    await page.getByLabel("Message").fill("short");
    await page.getByRole("button", { name: "Submit example" }).click();
    await expect(
      page.getByText("Message must be at least 10 characters."),
    ).toBeVisible();

    const results = await makeAxe(page).analyze();
    expect(results.violations).toEqual([]);
  });
});

test.describe("not-found page", () => {
  test("has no accessibility violations", async ({ page }) => {
    await page.goto("/this-route-does-not-exist");

    const results = await makeAxe(page).analyze();
    expect(results.violations).toEqual([]);
  });
});
