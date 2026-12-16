# Demoblaze E2E & API Playwright Automation

End-to-end checkout and user API tests for [Demoblaze](https://www.demoblaze.com/) using [Playwright](https://playwright.dev/), TypeScript, page objects, and JSON test data.

## Scenario

1. Add two products to the cart.
2. Verify the product count and names in the cart.
3. Open the order form, enter the client information, and purchase.
4. Verify the confirmation message, name, and card number, then close the confirmation.

The API tests cover registration, login, and token checking, including invalid credentials, duplicate users, and malformed tokens.

## Project structure

```
.
├── data/
│   ├── checkout.json        # Products and client info (test input)
│   ├── user.json            # User API test data
│   └── types.ts             # TypeScript types for the data
├── fixtures/
│   └── test-fixtures.ts     # Custom fixtures: page objects + test data
├── pages/                   # Page Objects
│   ├── HomePage.ts
│   ├── ProductPage.ts
│   ├── CartPage.ts
│   └── CheckoutModal.ts
├── tests/
│   ├── checkout.spec.ts     # Checkout scenario
│   └── user.api.spec.ts     # User API scenarios
├── playwright.config.ts
└── tsconfig.json
```

## Prerequisites

- Node.js 20+
- Internet access to the live Demoblaze site
- Internet access to `https://api.demoblaze.com` for API tests

## Setup

```bash
npm install
npx playwright install chromium firefox
```

Both browsers are configured to run by default. To run only one, install that browser and select it as shown below.

## Running the tests

```bash
npm test              # headless
npm run test:headed   # with a visible browser
```

Run a specific browser project:

```bash
npx playwright test --project=chromium
npx playwright test --project=firefox
npx playwright test --project=api
npm run test:headed -- --project=chromium
```

The `api` project runs without a browser. Browser projects run only the E2E tests; the default run includes all three projects.

The tests use a live external site. If concurrent runs encounter site delays, run the browser projects sequentially:

```bash
npx playwright test --workers=1
```

> **Ubuntu/Linux (Wayland):** headed Firefox can crash with `SIGSEGV` / `Failed to open Wayland display`. Run it on X11 by unsetting `WAYLAND_DISPLAY` for that command:
>
> ```bash
> env -u WAYLAND_DISPLAY npm run test:headed -- --project=firefox
> ```
>
> This doesn't apply to Windows, where the normal command works as is (the `env -u` prefix is Linux/macOS only). Chromium is not affected.

## Test report

Each test run generates an HTML report. Open the latest report with:

```bash
npm run report
```

Screenshots and traces are retained on failure and can be viewed from the report. In CI (`CI` is set), failed tests are retried twice.

## Test data

Edit [data/checkout.json](data/checkout.json) to change the product names or client details.

The data shape is defined in [data/types.ts](data/types.ts). [fixtures/test-fixtures.ts](fixtures/test-fixtures.ts) supplies the data and page objects to the test.

Edit [data/user.json](data/user.json) to change the API username prefix and test passwords. Each username adds a UTC date/time and a random suffix to avoid collisions between parallel runs and retries. The API tests encode passwords as Base64, as the Demoblaze site does; use only disposable test credentials. Registration creates accounts on the live service, which are not deleted by these tests.

## Design notes

- **Page objects**: locators and page actions live in `pages/`; the spec defines the scenario and assertions.
- **Fixtures**: page objects and test data are injected into tests.
