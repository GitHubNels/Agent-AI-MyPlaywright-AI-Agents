# Playwright + Cucumber automation framework

This starter uses Cucumber BDD, TypeScript, Playwright Page Objects, Gherkin Examples for test data, and isolated browser contexts per scenario. The combination is the hybrid approach: feature-driven tests with reusable page-level actions and configurable environment settings.

## Requirements

- Node.js 18 or later
- npm

## Setup

```powershell
npm install
npx playwright install chrome
Copy-Item .env.example .env
```

Login test data is defined in the feature file's `Examples` table, with both valid and invalid credential cases. `.env` is for environment configuration such as the base URL and browser settings, not scenario data.

## Run

```powershell
npm test
npm run typecheck
```

Each test run creates an HTML report at `reports/cucumber-report.html` and a JSON report at `reports/cucumber-report.json`. Open the HTML file in a browser to review scenario and step results; failure screenshots are attached to the report.

Google Chrome is the default. To run with bundled Chromium, Firefox, or WebKit:

```powershell
npm run test:chrome
npm run test:firefox
npm run test:webkit
npx cross-env BROWSER=chromium npm test
```

Install the corresponding Playwright browser first when needed:

```powershell
npx playwright install chrome chromium firefox webkit
```

Set `HEADLESS=false` in `.env` to see the browser. Override `BASE_URL`, `DEMO_USERNAME`, and `DEMO_PASSWORD` to reuse the scenario against another compatible environment.

## Framework layout

- `features/`: Gherkin scenarios and Cucumber step definitions
- `src/pages/`: Page Object Model, with shared base page and page-specific behavior
- `src/config/`: validated environment configuration
- `src/support/`: Cucumber World, browser factory, and scenario lifecycle/reporting hooks

The browser factory centralizes Chromium/Chrome/Firefox/WebKit selection. The custom Cucumber World provides scenario-scoped dependency injection, while hooks create and dispose isolated contexts and capture failure screenshots/traces. Add page objects and feature steps without coupling scenarios to browser setup.
