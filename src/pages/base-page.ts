import { Page } from "playwright";

export abstract class BasePage {
  protected constructor(protected readonly page: Page) {}

  async open(path = ""): Promise<void> {
    await this.page.goto(path, {
      waitUntil: "domcontentloaded",
      timeout: 60_000,
    });
  }
}
