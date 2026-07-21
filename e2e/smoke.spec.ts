import { expect, test } from "@playwright/test";

test("home links to the contact demo", async ({ page }) => {
  await page.goto("/");
  await page.getByRole("link", { name: "View form example" }).click();
  await expect(page).toHaveURL(/\/contact$/);
  await expect(
    page.getByRole("heading", { name: "Contact form" }),
  ).toBeVisible();
});

test("skip link jumps to main content", async ({ page }) => {
  await page.goto("/");
  await page.keyboard.press("Tab");
  const skipLink = page.getByRole("link", { name: "Skip to content" });
  await expect(skipLink).toBeFocused();
  await skipLink.press("Enter");
  await expect(page).toHaveURL(/#main$/);
});

test("contact form keeps values when one field is invalid", async ({
  page,
}) => {
  await page.goto("/contact");

  await page.getByLabel("Name").fill("Ada Lovelace");
  await page.getByLabel("Email").fill("ada@example.com");
  await page.getByLabel("Message").fill("short");
  await page.getByRole("button", { name: "Submit example" }).click();

  await expect(
    page.getByText("Message must be at least 10 characters."),
  ).toBeVisible();
  await expect(page.getByLabel("Name")).toHaveValue("Ada Lovelace");
  await expect(page.getByLabel("Email")).toHaveValue("ada@example.com");
});
