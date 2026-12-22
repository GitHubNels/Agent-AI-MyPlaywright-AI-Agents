import { Locator, Page } from "playwright";
import { expect } from "playwright/test";
import { BasePage } from "./base-page";

export class DashboardPage extends BasePage {
  private readonly dashboardHeading: Locator;
  private readonly userMenu: Locator;
  private readonly logoutLink: Locator;

  constructor(page: Page) {
    super(page);
    this.dashboardHeading = page.getByRole("heading", {
      name: "Dashboard",
      exact: true,
    });
    this.userMenu = page.locator(".oxd-userdropdown-tab");
    this.logoutLink = page.getByText("Logout", { exact: true });
  }

  async expectDashboardVisible(): Promise<void> {
    await this.page.waitForURL(/\/dashboard\/index/, {
      waitUntil: "domcontentloaded",
      timeout: 60_000,
    });
    await expect(this.dashboardHeading).toBeVisible({ timeout: 30_000 });
    await expect(this.page).toHaveURL(/\/dashboard\/index/);
  }

  async logout(): Promise<void> {
    await this.userMenu.click();
    await this.logoutLink.click();
  }
}
