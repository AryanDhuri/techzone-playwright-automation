# TechZone – Electronics E-commerce Website UI Automation Testing Using Playwright

A lightweight, modular **two-member BCA college project** featuring a modern electronics demo storefront (built with HTML5, CSS3, vanilla JavaScript, and `localStorage`) paired with a professional **Playwright Test** automation framework using the **Page Object Model (POM)**, data-driven testing, cross-browser execution (Chromium & Firefox), and GitHub Actions CI.

---

## Key Features

### Demo Storefront (`app/`)
- **Sleek Dark & Light Theme Toggle** (defaults to Dark Mode, saved in `localStorage`)
- **Zero-dependency Inline SVG Product Artwork** (crisp, theme-aware, zero broken images)
- **User Authentication** (Register, Login, Logout with pre-seeded demo account)
- **12 Electronics Products** with star ratings and live stock badges (`In Stock`, `Only 2 Left`, `Out of Stock`)
- **Live Search & Spec Filters** (Category, Brand, RAM, Max Price slider, Sort, Reset)
- **Product Comparison Modal** (side-by-side spec table, up to 3 products)
- **Wishlist Management** (toggle heart icons, counter badge, dedicated Wishlist view)
- **Slide-out Shopping Cart Drawer** (live subtotal + 18% GST + grand total, quantity & stock boundary validation)
- **Checkout, Confirmation & Order History** (inline validation, generated `TZ-XXXXXX` order IDs, persisted in `localStorage`)
- **Toast Notifications** for cart, wishlist, compare, auth, and order actions
- **Full `data-testid` Coverage** on every interactive element for reliable Playwright locators

### Seeded Demo Account
- **Email:** `demo@techzone.in`
- **Password:** `Password@123`

### Automation Framework (`pages/`, `tests/`, `test-data/`)
- **16 Meaningful Test Cases** (32 runs across Chromium & Firefox) — see [`TEST_CASES.md`](TEST_CASES.md)
- **3 Negative Test Cases** (empty login/register, invalid credentials, invalid checkout fields)
- **4 Boundary Test Cases** (quantity `0`, negative quantity `-2`, exceeding stock limit, disabled out-of-stock button)
- **1 Full E2E Purchase Workflow** (Login → Search & Filter → Cart → Checkout → Order Confirmation → Order History)
- **Page Object Model (POM)** classes inside `pages/`
- **Data-Driven Testing** powered by `test-data/testdata.json`
- **Pro QA Config** (`playwright.config.js`): automatic `webServer`, HTML reporter (`open: 'never'`), `trace: 'on-first-retry'`, `video: 'retain-on-failure'`, `screenshot: 'only-on-failure'`
- **Explicit Key-Step Screenshots** saved automatically to `screenshots/chromium/` and `screenshots/firefox/`
- **Zero `waitForTimeout` calls** — uses Playwright's built-in auto-waiting and web-first assertions
- **GitHub Actions CI** in `.github/workflows/playwright.yml`

---

## Project Structure

```text
techzone-playwright-automation/
├── app/                          # Local Electronics Demo Website
│   ├── index.html                # App shell (views, drawers, modals, data-testids)
│   ├── css/
│   │   ├── variables.css         # Dark/Light theme CSS tokens
│   │   ├── styles.css            # Layout, navbar, hero, filters, grid, forms
│   │   └── components.css        # Buttons, badges, drawer, modals, toasts
│   └── js/
│       ├── data.js               # Product catalogue, tax rate & seed user
│       ├── icons.js              # Inline SVG product illustrations
│       ├── storage.js            # Safe localStorage wrapper
│       ├── ui.js                 # Toasts, currency, ratings, stock badges
│       ├── auth.js               # Register, login, logout & validation
│       ├── catalog.js            # Search, filters, sorting & grid rendering
│       ├── compare.js            # Comparison bar & modal
│       ├── wishlist.js           # Wishlist toggle & view
│       ├── cart.js               # Cart drawer, totals & boundary checks
│       ├── checkout.js           # Checkout validation, confirmation & history
│       └── app.js                # Theme switcher, navigation & initialization
├── pages/                        # Page Object Model (POM) classes
│   ├── BasePage.js               # Shared navbar, theme, state & screenshot helpers
│   ├── AuthPage.js               # Login/Register modal POM
│   ├── StorePage.js              # Search, filters, cards, wishlist & compare POM
│   ├── CartDrawer.js             # Shopping cart drawer POM
│   ├── CompareModal.js           # Comparison modal POM
│   ├── CheckoutPage.js           # Checkout form & errors POM
│   └── OrdersPage.js             # Confirmation & order history POM
├── tests/                        # Playwright test specifications
│   ├── auth.spec.js              # TC-02 to TC-05
│   ├── catalog-ui.spec.js        # TC-01, TC-06 to TC-09
│   ├── cart-boundary.spec.js     # TC-10 to TC-14
│   ├── checkout.spec.js          # TC-15
│   └── e2e-purchase.spec.js      # TC-16
├── test-data/
│   └── testdata.json             # Centralized dummy data & boundary values
├── scripts/
│   └── serve.js                  # Zero-dependency Node static server for app/
├── screenshots/                  # Key-step screenshots generated by test runs
├── .github/workflows/
│   └── playwright.yml            # GitHub Actions CI pipeline
├── playwright.config.js          # Cross-browser & reporter configuration
├── package.json                  # Project scripts & dependencies
├── TEST_CASES.md                 # Formal college test case sheet
└── README.md                     # Documentation & viva guide
```

---

## Quick Start

### 1. Prerequisites
- **Node.js** (v18+ recommended) and **npm**

### 2. Install Dependencies & Browsers
```bash
npm install
npx playwright install chromium firefox
```

### 3. Run the Demo Website Manually (Optional)
```bash
npm start
```
Open `http://127.0.0.1:4173` in your browser.

### 4. Run Automated Tests
Playwright automatically starts the local server via `webServer`, so you do **not** need a second terminal:

```bash
# Run all tests on both Chromium and Firefox
npm test

# Run only on Chromium
npm run test:chromium

# Run only on Firefox
npm run test:firefox

# Run with visible browser windows
npm run test:headed

# Open interactive Playwright UI Mode (great for demos/viva!)
npm run test:ui

# View the HTML test report
npm run report
```

---

## Team Division (2 Members)

| Member | Storefront Modules | Page Objects & Test Specs |
| :--- | :--- | :--- |
| **Member 1** | `catalog.js`, `compare.js`, `icons.js`, `variables.css` | `StorePage.js`, `CompareModal.js`, `catalog-ui.spec.js` |
| **Member 2** | `auth.js`, `wishlist.js`, `cart.js`, `checkout.js` | `AuthPage.js`, `CartDrawer.js`, `CheckoutPage.js`, `OrdersPage.js`, `auth.spec.js`, `cart-boundary.spec.js`, `checkout.spec.js`, `e2e-purchase.spec.js` |

---

## How to Extend the Project

1. **Add a new product:** Append a product object to `PRODUCTS` in `app/js/data.js` (reuse an existing `iconType`: `laptop`, `phone`, `headphones`, `earbuds`, `keyboard`, `mouse`, or `hub`).
2. **Add a new interactive element:** Give it a descriptive `data-testid="..."` attribute in `app/index.html` or its JS renderer.
3. **Update Page Object:** Add the locator and helper method inside the matching class in `pages/`.
4. **Add test data & spec:** Put input values in `test-data/testdata.json` and write assertions inside `tests/` using `expect(...)`.

---

## Quick Viva Notes (How to Explain It Simply)
- **Why no backend?** We used `localStorage` so the focus stays on UI automation, fast execution, and zero setup failures on lab/evaluator computers.
- **Why Page Object Model (POM)?** If a button ID or layout changes, we only update **one** Page Object file instead of editing dozens of test cases.
- **Why `data-testid`?** Styling classes change often; `data-testid` attributes give Playwright stable, unambiguous locators.
- **Why Data-Driven Testing?** Separating test values into `test-data/testdata.json` keeps tests readable and makes adding negative/boundary inputs effortless.
- **Why no `waitForTimeout`?** Fixed sleeps slow tests down and cause flakiness; Playwright automatically waits until elements are visible, enabled, and stable.
- **Why `novalidate` on forms?** Disabling browser-native popup bubbles lets our app show consistent, testable inline validation errors in both Chromium and Firefox.
