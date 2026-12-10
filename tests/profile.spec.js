import { test, expect } from "@playwright/test";
import { ProfilePage } from "../pages/ProfilePage.js";

test.use({
  storageState: "playwright/.auth/user.json",
});

test("Should display mocked profile data", async ({ page }) => {
  const profilePage = new ProfilePage(page);

  await page.route("**/api/users/profile", async (route) => {
    const response = await route.fetch();
    const body = await response.json();

    body.data.name = "Testing";
    body.data.lastName = "Automation";

    await route.fulfill({
      response,
      json: body,
    });
  });

  await profilePage.open();

  await expect(profilePage.profileName).toHaveText("Testing Automation");
});
