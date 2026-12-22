import { Given, Then, When } from "@cucumber/cucumber";
import { DashboardPage } from "../../src/pages/dashboard-page";
import { LoginPage } from "../../src/pages/login-page";
import { CustomWorld, requirePage } from "../../src/support/custom-world";

Given("I am on the OrangeHRM login page", async function (this: CustomWorld) {
  this.loginPage = new LoginPage(requirePage(this));
  await this.loginPage.openLoginPage();
});

When(
  "I log in with username {string} and password {string}",
  async function (this: CustomWorld, username: string, password: string) {
    if (!this.loginPage) {
      throw new Error("Login page was not initialized by the preceding step.");
    }
    await this.loginPage.login(username, password);
    this.dashboardPage = new DashboardPage(requirePage(this));
  },
);

Then(
  "I should see the {string} login result",
  async function (this: CustomWorld, expectedResult: string) {
    if (expectedResult === "dashboard") {
      if (!this.dashboardPage) {
        throw new Error("Dashboard page was not initialized after login.");
      }
      await this.dashboardPage.expectDashboardVisible();
      return;
    }

    if (expectedResult === "invalid credentials") {
      if (!this.loginPage) {
        throw new Error("Login page was not initialized before login.");
      }
      await this.loginPage.expectInvalidCredentials();
      return;
    }

    throw new Error(`Unsupported expected login result: "${expectedResult}".`);
  },
);

Then(
  "I should return to the login page, logging out if needed",
  async function (this: CustomWorld) {
    const page = requirePage(this);
    if (/\/dashboard\/index/.test(page.url())) {
      if (!this.dashboardPage) {
        throw new Error("Dashboard page was not initialized before logout.");
      }
      await this.dashboardPage.logout();
    }

    if (!this.loginPage) {
      this.loginPage = new LoginPage(page);
    }
    await this.loginPage.expectLoginPageVisible();
  },
);
