# QA Automation Playwright Framework

**A maintainable UI and API test automation framework for e-commerce applications, built with JavaScript, Playwright Test, and Docker.**

<p align="center">
  <a href="https://github.com/Ali-Ennadafy/QA-Automation-Playwright-Framework">
    <img src="https://img.shields.io/badge/Project-Playwright%20Automation-2EAD33?logo=playwright&logoColor=white" alt="Playwright Automation"/>
  </a>
  <img src="https://img.shields.io/badge/Language-JavaScript-F7DF1E?logo=javascript&logoColor=black" alt="JavaScript"/>
  <img src="https://img.shields.io/badge/Playwright-Test%20Automation-2EAD33?logo=playwright&logoColor=white" alt="Playwright"/>
  <img src="https://img.shields.io/badge/Environment-Docker-2496ED?logo=docker&logoColor=white" alt="Docker"/>
  <img src="https://img.shields.io/badge/CI-GitHub%20Actions-2088FF?logo=githubactions&logoColor=white" alt="GitHub Actions"/>
</p>

<p align="center">
  <a href="https://github.com/Ali-Ennadafy/QA-Automation-Playwright-Framework/actions/workflows/playwright.yml">
    <img src="https://github.com/Ali-Ennadafy/QA-Automation-Playwright-Framework/actions/workflows/playwright.yml/badge.svg?branch=main" alt="Playwright Tests"/>
  </a>
</p>

<p align="center">
  <a href="#overview">Overview</a> ·
  <a href="#architecture">Architecture</a> ·
  <a href="#test-coverage">Test Coverage</a> ·
  <a href="#getting-started">Getting Started</a> ·
  <a href="#ci-cd">CI/CD</a> ·
  <a href="#roadmap">Roadmap</a>
</p>

---

## Overview

This project is a practical QA Automation Engineering initiative focused on designing, implementing, and maintaining automated tests for a local [nopCommerce](https://www.nopcommerce.com/) e-commerce application.

It applies software testing principles throughout the automation lifecycle:

**Product Discovery → Requirements Analysis → Test Strategy → Test Design → Automation Architecture → Test Execution → Reporting → Maintenance**

The framework uses JavaScript and Playwright Test for UI and API automation. Docker provides a controlled local application environment backed by SQL Server, while GitHub Actions supports automated CI execution.

The objective is to validate critical e-commerce workflows, API behavior, and business rules through maintainable and reusable automated tests.

## The Problem

Reliable test automation requires more than writing browser scripts.

- **Unreliable external environments:** CAPTCHA challenges and access restrictions can interfere with automation against public demo websites.
- **Poor maintainability:** duplicated test logic makes selector and workflow changes expensive.
- **Business-critical functionality:** authentication, product configuration, and cart calculations require meaningful assertions.
- **API reliability:** application endpoints need validation beyond browser-level checks.
- **Test debugging:** failures need reproducible conditions and useful execution evidence.
- **Framework scalability:** tests, page interactions, configuration, and test data should have clearly separated responsibilities.

## The Solution

The project addresses these challenges through a structured automation framework and a controlled local test environment.

| Challenge | Engineering approach |
|---|---|
| External demo restrictions | Run nopCommerce locally using Docker |
| Duplicated UI interactions | Apply the Page Object Model (POM) |
| Difficult-to-maintain tests | Separate test scenarios from page interactions |
| E-commerce business rules | Validate product options, quantities, and cart calculations |
| API behavior | Organize API tests by resource |
| Growing test scope | Structure tests by feature and responsibility |
| Repeated execution | Automate test execution through GitHub Actions |
| Failure investigation | Generate Playwright HTML reports and execution artifacts |

**Engineering principle:** validate observable application behavior and business outcomes, not simply whether an interaction succeeds.

## Framework Demo

A representative execution GIF is planned but has not yet been added.

The intended demonstration will show a real browser execution against the local nopCommerce application, including a representative product workflow and the resulting test execution.

The recording will be added after it has been captured and verified.

## Technology Stack

| Technology | Role in the project |
|---|---|
| JavaScript | Automation language |
| Node.js | Runtime and dependency management |
| Playwright Test | UI automation, API testing, assertions, and test runner |
| Page Object Model | Reusable UI interaction layer |
| nopCommerce | Application under test |
| Docker | Local application environment |
| SQL Server | Application database |
| Git and GitHub | Version control and collaboration |
| GitHub Actions | Continuous integration |

## Architecture

The framework separates test scenarios, reusable page interactions, API test execution, configuration, and supporting documentation.

### Repository structure

The following structure reflects the tracked project files:

```text
QA-Automation-Playwright-Framework/
│
├── .github/
│   ├── scripts/
│   │   ├── decrypt-backup.js
│   │   ├── Decrypt-Backup.ps1
│   │   └── Encrypt-Backup.ps1
│   └── workflows/
│       └── playwright.yml
│
├── docs/
│   ├── Api/
│   │   ├── API-Exploration-Findings.md
│   │   └── API-Test-Cases.md
│   │
│   ├── Automation-Architecture/
│   │   └── automation-architecture.md
│   │
│   ├── Requirements/
│   │   ├── Requirements Baseline.md
│   │   └── Requirements Template.md
│   │
│   ├── Test_Design/
│   │   └── Test_Design.md
│   │
│   ├── Test_Strategy/
│   │   └── Test-strategy.md
│   │
│   └── product-discovery/
│       ├── actors.md
│       ├── admin-modules.md
│       ├── Business-Critical Flows.md
│       ├── frontend-modules.md
│       ├── Integrations-External Dependencies.md
│       ├── main-business-workflows.md
│       ├── product-overview.md
│       ├── Risks-Constraints.md
│       └── Testable Areas.md
│
├── fixtures/
│   └── api.fixture.js
│
├── pages/
│   ├── CartPage.js
│   ├── CheckoutPage.js
│   ├── LoginPage.js
│   ├── ProductPage.js
│   ├── RegistrationPage.js
│   ├── SearchPage.js
│   └── WishlistPage.js
│
├── tests/
│   ├── API/
│   │   ├── categories/
│   │   │   └── CategoriesTest.spec.js
│   │   ├── customers/
│   │   │   └── CustomersTest.spec.js
│   │   ├── logs/
│   │   │   └── LogsTest.spec.js
│   │   ├── manufacturers/
│   │   │   └── ManufacturersTest.spec.js
│   │   ├── orders/
│   │   │   └── OrdersTest.spec.js
│   │   ├── products/
│   │   │   └── ProductsTest.spec.js
│   │   └── shipments/
│   │       └── ShipmentsTest.spec.js
│   │
│   └── ui/
│       ├── cart/
│       │   ├── CartQuantityTest.spec.js
│       │   └── CartTest.spec.js
│       ├── checkout/
│       │   └── CheckoutTest.spec.js
│       ├── home.spec.js
│       ├── login/
│       │   └── LoginTest.spec.js
│       ├── product/
│       │   └── ProductTest.spec.js
│       ├── registration/
│       │   └── RegistrationTest.spec.js
│       ├── search/
│       │   └── SearchTest.spec.js
│       └── wishlist/
│           └── WishlistTest.spec.js
│
├── .env.example
├── .gitignore
├── package.json
├── package-lock.json
├── playwright.config.js
└── README.md
```

The local `nopcommerce-environment/` directory contains environment configuration and database-related files. Local configuration and backup files are excluded from Git where appropriate.

### Design principles

- **Separation of concerns:** test scenarios and page interactions have distinct responsibilities.
- **Reusability:** shared page methods reduce unnecessary duplication.
- **Readability:** tests describe user behavior and expected outcomes.
- **Maintainability:** centralized page interactions make UI changes easier to manage.
- **Extensibility:** UI and API tests are organized so additional coverage can be introduced incrementally.

## Test Coverage

The framework currently covers critical e-commerce user journeys and selected API resources.

### UI automation

| Area | Validation objective |
|---|---|
| Home page | Verify navigation and page title |
| Registration | Validate customer registration |
| Login | Validate authentication behavior |
| Product details | Verify product information and configuration |
| Product attributes | Validate option selection and price changes |
| Shopping cart | Validate added products, quantities, and subtotals |
| Checkout | Validate checkout workflow |
| Search | Validate product search behavior |
| Wishlist | Validate wishlist navigation and interactions |

### API automation

| API resource | Validation objective |
|---|---|
| Categories | Validate category endpoint behavior |
| Customers | Validate customer endpoint behavior |
| Logs | Validate log endpoint behavior |
| Manufacturers | Validate manufacturer endpoint behavior |
| Orders | Validate order endpoint behavior |
| Products | Validate product endpoint behavior |
| Shipments | Validate shipment endpoint behavior |

### Verified execution results

The following full-suite execution has been verified:

| Test group | Result |
|---|---:|
| UI executions — Chromium | 15 passed |
| UI executions — Firefox | 15 passed |
| UI executions — WebKit | 15 passed |
| API tests | 33 passed |
| **Total** | **78 passed** |

The three UI browser projects account for 45 executions of the UI test suite. The API suite accounts for 33 tests.

**Verified result: 78 passed, 0 failed** in the recorded full-suite execution.

These figures describe the verified execution, not a claim that every possible business scenario or boundary condition has been automated.

### Example: Business rule validation

Consider a product configuration with an expected unit price of `$285`.

For a quantity of two:

```text
Expected subtotal = 285 × 2 = $570
```

An automated test should compare the application's actual result against the expected value, using the correct product options, quantity, and pricing rules.

This validates business behavior rather than merely checking that the Add to Cart interaction succeeds.

## Local Test Environment

### Why Docker?

The public nopCommerce demo presented CAPTCHA and access-related obstacles during browser automation.

To obtain greater control over the application environment, the project uses a locally hosted nopCommerce instance with a SQL Server database running in Docker.

**Local environment**

- Application: nopCommerce
- Local application URL: `http://127.0.0.1:8080` (subject to the configured `BASE_URL`)
- Database: SQL Server
- Environment management: Docker

Docker provides environment isolation and repeatability, but does not automatically guarantee deterministic tests. Consistent test data, configuration, and test isolation remain important.

## Getting Started

### Prerequisites

Install:

- [Node.js](https://nodejs.org/)
- [Docker Desktop](https://www.docker.com/products/docker-desktop/)
- [Git](https://git-scm.com/)

The local nopCommerce application and its database must be running before executing UI tests.

### 1. Clone the repository

```bash
git clone https://github.com/Ali-Ennadafy/QA-Automation-Playwright-Framework.git

cd QA-Automation-Playwright-Framework
```

### 2. Install project dependencies

```bash
npm install
```

### 3. Install Playwright browsers

```bash
npx playwright install
```

On Linux CI environments, additional browser system dependencies may be required.

### 4. Start and verify the application

Start the local nopCommerce Docker environment using the project's environment configuration.

Verify that the application is accessible at the configured local URL.

The default Playwright `baseURL` should match the local environment. It can also be overridden through the `BASE_URL` environment variable.

### 5. Execute the tests

Run the complete suite:

```bash
npx playwright test
```

Run UI tests in a specific browser project:

```bash
npx playwright test --project=chromium
npx playwright test --project=firefox
npx playwright test --project=webkit
```

Run API tests:

```bash
npx playwright test --project=api
```

Run tests with the browser visible:

```bash
npx playwright test --headed
```

Open the HTML report after an execution:

```bash
npx playwright show-report
```

**Important:** Playwright test execution does not automatically start Docker containers or initialize the application database. The required environment must be prepared separately.

## CI/CD

The project uses GitHub Actions to automate test execution.

The workflow is defined in:

```text
.github/workflows/playwright.yml
```

The CI pipeline integrates the application environment with Playwright test execution and collects test reports and failure artifacts.

### Verified CI result

GitHub Actions Run **#132**, on the `main` branch after the project merge, completed successfully:

- UI and API test execution completed.
- All 78 tests passed.
- No failed tests were reported in that run.

This confirms that the framework has been executed successfully in the GitHub Actions environment, in addition to local test execution.

The workflow remains subject to future maintenance as application dependencies, browser versions, and test coverage evolve.

## Test Strategy and Quality Engineering

The project follows a testing lifecycle that connects test design with automation implementation.

- Product discovery and requirements analysis
- Risk-based testing and prioritization
- Test strategy and scenario design
- Identification of critical customer journeys
- Test data and environment planning
- Defect investigation and failure analysis
- Automation architecture and maintainability
- Validation of functional behavior and business rules
- UI and API test execution
- CI feedback and reporting

The objective is to build automation around meaningful quality risks rather than simply maximizing the number of test scripts.

## Roadmap

The roadmap reflects the current state of the project and the next areas of improvement.

### Completed and verified

- [x] Product discovery and requirements analysis
- [x] Initial test strategy and test design
- [x] Local nopCommerce environment using Docker
- [x] Initial Playwright UI automation and Page Objects
- [x] API automation across seven API resources
- [x] Chromium, Firefox, and WebKit UI execution
- [x] Full-suite execution with 78 passing tests
- [x] GitHub Actions workflow execution verified on `main`
- [x] CI test report and failure-artifact collection

### Future improvements

- [ ] Expand negative and boundary-value scenarios
- [ ] Extend checkout and e-commerce business-rule coverage
- [ ] Improve reusable fixtures and environment configuration
- [ ] Expand API assertions and negative-response validation
- [ ] Improve reporting and failure diagnostics
- [ ] Capture and publish a representative test execution GIF
- [ ] Document additional verified test results and maintenance practices

Checklist items should only be marked complete once the corresponding implementation has been verified.

## Project Status

**Status: Active development — core automation and CI pipeline verified.**

The project has an implemented UI and API automation framework, a Docker-based local application environment, and a GitHub Actions pipeline with a verified full-suite execution of 78 passing tests.

Further work is focused on expanding scenario coverage, strengthening negative and boundary-value validation, improving maintainability, and documenting representative executions.

The project is not presented as complete: its purpose is to demonstrate an evolving, practical approach to QA Automation Engineering.

## Author

**Ali Ennadafy**

QA Automation | Software Testing | JavaScript | Playwright

- **GitHub Profile:** [Ali-Ennadafy](https://github.com/Ali-Ennadafy)
- **Project Repository:** [QA-Automation-Playwright-Framework](https://github.com/Ali-Ennadafy/QA-Automation-Playwright-Framework)
- **Portfolio:** [ali-ennadafy-portfolio.netlify.app](https://ali-ennadafy-portfolio.netlify.app)

---

*Built to apply software testing principles and develop practical skills in maintainable test automation engineering.*