import {
  After,
  Before,
  Status,
  setDefaultTimeout,
} from "@cucumber/cucumber";
import { mkdir } from "node:fs/promises";
import { BrowserFactory } from "./browser-factory";
import { CustomWorld } from "./custom-world";

setDefaultTimeout(60_000);

Before(async function (this: CustomWorld) {
  this.browser = await BrowserFactory.launch();
  this.context = await this.browser.newContext({
    viewport: null,
  });
  await this.context.tracing.start({
    screenshots: true,
    snapshots: true,
  });
  this.page = await this.context.newPage();
});

After(async function (this: CustomWorld, { result, pickle }) {
  if (!this.browser) {
    return;
  }

  try {
    if (!this.context) {
      return;
    }

    const failed = result?.status === Status.FAILED;
    if (failed && this.page) {
      await this.attach(await this.page.screenshot({ fullPage: true }), "image/png");
    }

    if (failed) {
      await mkdir("reports/traces", { recursive: true });
      const traceName = pickle.name.replace(/[^a-zA-Z0-9-_]+/g, "-");
      await this.context.tracing.stop({
        path: `reports/traces/${traceName}.zip`,
      });
    } else {
      await this.context.tracing.stop();
    }
  } finally {
    await this.context?.close();
    await this.browser.close();
  }
});
