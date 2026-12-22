import {
  Browser,
  BrowserType,
  chromium,
  firefox,
  webkit,
} from "playwright";
import { BrowserName, environment } from "../config/environment";

const browserTypes: Record<Exclude<BrowserName, "chrome">, BrowserType> = {
  chromium,
  firefox,
  webkit,
};

export class BrowserFactory {
  static launch(browserName: BrowserName = environment.browser): Promise<Browser> {
    if (browserName === "chrome") {
      return chromium.launch({
        channel: "chrome",
        headless: environment.headless,
        args: ["--start-maximized"],
      });
    }

    return browserTypes[browserName].launch({
      headless: environment.headless,
    });
  }
}
