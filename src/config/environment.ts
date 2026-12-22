import "dotenv/config";

const supportedBrowsers = ["chromium", "chrome", "firefox", "webkit"] as const;
export type BrowserName = (typeof supportedBrowsers)[number];

function readBrowser(): BrowserName {
  const browser = (process.env.BROWSER ?? "chrome").toLowerCase();
  if (!supportedBrowsers.includes(browser as BrowserName)) {
    throw new Error(
      `Unsupported BROWSER "${browser}". Choose one of: ${supportedBrowsers.join(", ")}.`,
    );
  }
  return browser as BrowserName;
}

export const environment = {
  baseUrl: process.env.BASE_URL ?? "https://opensource-demo.orangehrmlive.com",
  browser: readBrowser(),
  headless: (process.env.HEADLESS ?? "false").toLowerCase() !== "false",
};
