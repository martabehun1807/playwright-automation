import { test as base } from "@playwright/test";
import { GaragePage } from "../pages/GaragePage.js";

export const test = base.extend({
  userGaragePage: async ({ browser }, use) => {
    const context = await browser.newContext({
      storageState: "playwright/.auth/user.json",
      baseURL: process.env.BASE_URL,
      httpCredentials: {
        username: process.env.HTTP_USERNAME,
        password: process.env.HTTP_PASSWORD,
      },
    });

    try {
      const page = await context.newPage();
      const garagePage = new GaragePage(page);

      await garagePage.open();
      await use(garagePage);
    } finally {
      await context.close();
    }
  },
});

export { expect } from "@playwright/test";
