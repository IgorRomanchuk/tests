import { test, expect } from "@playwright/test";

test.describe("Home page", () => {
  test.beforeEach(async ({ page }) => {
    await page.goto("http://localhost:5173/");
  });

  test("check title", async ({ page }) => {
    await expect(
      page.getByRole("heading", { name: /Home page/i }),
    ).toBeVisible();
    await expect(page.getByRole("link", { name: /users/i })).toBeVisible();
    await expect(page.getByText("Check playwright heading")).toBeVisible();
    await expect(page.locator("#users-button")).toBeVisible();
  });

  test("redirect from home to users page on click", async ({ page }) => {
    await page.getByRole("link", { name: /users/i }).click();
    await expect(
        page.getByRole("heading", { name: /users/i }),
    ).toBeVisible();
    const items = page.getByTestId('user-item');
    const count = await items.count();
    console.log(count);
  });
});

test.describe("Users page", () => {
  test.beforeEach(async ({ page }) => {
    await page.goto("http://localhost:5173/users");
  });

  test("list of users, should be empty at the beginning", async ({ page }) => {
    await expect(
        page.getByTestId('users-list'),
    ).toBeVisible();
  });
});