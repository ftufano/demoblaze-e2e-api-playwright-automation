# Demoblaze E2E Playwright Automation

End-to-end tests for [Demoblaze](https://www.demoblaze.com/) built with [Playwright](https://playwright.dev/) and TypeScript, using the Page Object Model (POM) and external JSON test data.

## Scenario

1. Open the home page and add two products (from the JSON file) to the cart.
2. Verify the cart contents and total.
3. Place the order and fill in the client information.
4. Assert the order confirmation ("Thank you for your purchase!") with the expected amount, name and card.

## Project structure

```
.
├── data/
│   ├── checkout.json        # Products and client info (test input)
│   └── types.ts             # TypeScript types for the data
├── fixtures/
│   └── test-fixtures.ts     # Custom fixtures: page objects + test data
├── pages/                   # Page Objects
│   ├── HomePage.ts
│   ├── ProductPage.ts
│   ├── CartPage.ts
│   └── CheckoutModal.ts
├── tests/
│   └── checkout.spec.ts     # Checkout scenario
├── playwright.config.ts
└── tsconfig.json
```

## Prerequisites

- Node.js 18+

## Setup

```bash
npm install
npx playwright install chromium
npx playwright install firefox   # optional: second browser
```

Install all configured browsers at once with `npx playwright install`.

## Running the tests

```bash
npm test              # headless
npm run test:headed   # with a visible browser
npm run report        # open the HTML report
```

### Selecting a browser

Browsers are defined as projects in [playwright.config.ts](playwright.config.ts) (`chromium`, `firefox`). By default all projects run; pick one with `--project`:

```bash
npx playwright test --project=chromium
npx playwright test --project=firefox
npx playwright test --project=chromium --project=firefox --headed
```

### Headed mode with a specific browser

```bash
npm run test:headed -- --project=chromium
npm run test:headed -- --project=firefox
```

> **Ubuntu/Linux (Wayland):** headed Firefox can crash with `SIGSEGV` / `Failed to open Wayland display`. Run it on X11 by unsetting `WAYLAND_DISPLAY` for that command:
>
> ```bash
> env -u WAYLAND_DISPLAY npm run test:headed -- --project=firefox
> ```
>
> This doesn't apply to Windows, where the normal command works as is (the `env -u` prefix is Linux/macOS only). Chromium is not affected.

To add another browser (e.g. WebKit), add a project with `browserName: "webkit"` and run `npx playwright install webkit`.

## Test data

Edit [data/checkout.json](data/checkout.json) to change the products or client details. Each product needs a `category` (`Phones`, `Laptops` or `Monitors`), the exact `name` and its `price`; the expected cart total is computed from these prices.

## Design notes

- **POM**: locators and page actions live in `pages/`; specs contain only the flow and assertions.
- **Fixtures**: page objects and data are injected into tests, so specs don't construct them manually.
- **Reporting**: HTML report; traces and screenshots are kept on failure. In CI (`CI` env var set) retries are 2.
