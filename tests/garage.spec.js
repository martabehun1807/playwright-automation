import { test, expect } from "../fixtures/userGaragePage.js";

test("Should open Garage page as an authenticated user", async ({
  userGaragePage,
}) => {
  await expect(userGaragePage.page).toHaveURL(/\/panel\/garage/);
  await expect(userGaragePage.heading).toBeVisible();
  await expect(userGaragePage.addCarButton).toBeVisible();
});
