export class GaragePage {
  constructor(page) {
    this.page = page;
    this.heading = page.getByRole("heading", { name: "Garage" });
    this.addCarButton = page.getByRole("button", { name: "Add car" });
  }

  async open() {
    await this.page.goto("/panel/garage");
  }
}
