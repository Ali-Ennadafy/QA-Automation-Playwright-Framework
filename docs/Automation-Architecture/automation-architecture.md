# Automation Architecture

## 1. Architecture Overview

This project uses a layered Playwright automation architecture
designed to support maintainability, reusability, scalability,
and separation of responsibilities.

The framework supports both UI and API automation.

---

## 2. Project Structure

```text

QA-Automation-Playwright-Framework/
│
├── tests/
│   ├── ui/
│   │   ├── registration/
│   │   ├── login/
│   │   ├── product/
│   │   ├── search/
│   │   ├── cart/
│   │   ├── checkout/
│   │   ├── account/
│   │   └── wishlist/
│   │
│   └── api/
│       ├── products/
│       ├── categories/
│       ├── manufacturers/
│       ├── customers/
│       ├── logs/
│       ├── orders/
│       └── shipments/
│
├── pages/
│   ├── LoginPage.js
│   ├── RegistrationPage.js
│   ├── ProductPage.js
│   ├── SearchPage.js
│   ├── CartPage.js
│   ├── CheckoutPage.js
│   ├── AccountPage.js
│   └── WishlistPage.js
│
├── components/
│   ├── Header.js
│   ├── Navigation.js
│   ├── SearchBox.js
│   ├── ProductCard.js
│   └── CartSummary.js
│
├── api/
│   ├── clients/
│   │   ├── ApiClient.js
│   │   ├── ProductsClient.js
│   │   ├── CategoriesClient.js
│   │   ├── ManufacturersClient.js
│   │   ├── CustomersClient.js
│   │   ├── OrdersClient.js
│   │   ├── LogsClient.js
│   │   └── ShipmentsClient.js
│   │
│   ├── schemas/
│   │   ├── products/
│   │   ├── categories/
│   │   ├── customers/
│   │   └── orders/
│   │
│   └── helpers/
│       ├── response.helper.js
│       └── query.helper.js
│
├── fixtures/
│   ├── ui.fixture.js
│   ├── api.fixture.js
│   └── auth.fixture.js
│
├── test-data/
│   ├── ui/
│   │   ├── users/
│   │   ├── products/
│   │   └── checkout/
│   │
│   └── api/
│       ├── products/
│       ├── customers/
│       └── orders/
│
├── config/
│   ├── config.js
│   └── environments/
│
├── utils/
│   ├── logger.js
│   ├── date.util.js
│   ├── random.util.js
│   └── retry.util.js
│
├── reports/
├── screenshots/
├── videos/
├── traces/
│
├── docs/
│   ├── Requirements/
│   ├── Test-Strategy/
│   ├── Test-Design/
│   ├── Automation-Architecture/
│   └── api/
│       ├── API-Test-Cases.md
│       └── API-Exploration-Findings.md
│
├── .github/
│   └── workflows/
│       ├── smoke.yml
│       ├── regression.yml
│       └── scheduled.yml
│
├── docker/
├── playwright.config.js
├── package.json
├── package-lock.json
├── .env.example
├── .gitignore
└── README.md