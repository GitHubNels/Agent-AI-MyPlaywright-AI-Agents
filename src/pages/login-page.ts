import { Locator, Page } from "playwright";
import { expect } from "playwright/test";
import { environment } from "../config/environment";
import { BasePage } from "./base-page";

export class LoginPage extends BasePage {
  private readonly usernameInput: Locator;
  private readonly passwordInput: Locator;
  private readonly loginButton: Locator;

  constructor(page: Page) {
    super(page);
    this.usernameInput = page.getByPlaceholder("Username");
    this.passwordInput = page.getByPlaceholder("Password");
    this.loginButton = page.getByRole("button", { name: "Login" });
  }

  async openLoginPage(): Promise<void> {
    await this.open(`${environment.baseUrl}/web/index.php/auth/login`);
  }

  async login(username: string, password: string): Promise<void> {
    await this.usernameInput.fill(username);
    await this.passwordInput.fill(password);
    await this.loginButton.click();
  }

  async expectInvalidCredentials(): Promise<void> {
    await expect(this.page.getByText("Invalid credentials", { exact: true }))
      .toBeVisible({ timeout: 30_000 });
    await expect(this.page).toHaveURL(/\/auth\/login/);
  }

  async expectLoginPageVisible(): Promise<void> {
    await expect(this.loginButton).toBeVisible();
    await expect(this.page).toHaveURL(/\/auth\/login/);
  }
}
