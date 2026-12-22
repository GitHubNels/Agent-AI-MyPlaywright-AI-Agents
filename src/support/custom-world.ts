import {
  IWorldOptions,
  World,
  setWorldConstructor,
} from "@cucumber/cucumber";
import { Browser, BrowserContext, Page } from "playwright";
import { DashboardPage } from "../pages/dashboard-page";
import { LoginPage } from "../pages/login-page";

export class CustomWorld extends World {
  browser?: Browser;
  context?: BrowserContext;
  page?: Page;
  loginPage?: LoginPage;
  dashboardPage?: DashboardPage;

  constructor(options: IWorldOptions) {
    super(options);
  }
}

setWorldConstructor(CustomWorld);

export function requirePage(world: CustomWorld): Page {
  if (!world.page) {
    throw new Error("The scenario browser page has not been initialized.");
  }
  return world.page;
}
