require("node:fs").mkdirSync("reports", { recursive: true });

module.exports = {
  default: {
    requireModule: ["ts-node/register"],
    require: [
      "src/support/hooks.ts",
      "features/step-definitions/**/*.ts"
    ],
    paths: ["features/**/*.feature"],
    format: [
      "progress",
      "json:reports/cucumber-report.json",
      "html:reports/cucumber-report.html"
    ],
    formatOptions: {
      snippetInterface: "async-await"
    },
    parallel: 1
  }
};
