export class ProfilePage {
  constructor(page) {
    this.page = page;
    this.profileName = page.locator(".profile_name");
  }

  async open() {
    await this.page.goto("/panel/profile");
  }
}
