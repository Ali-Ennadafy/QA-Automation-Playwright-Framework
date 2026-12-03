# QA Automation Playwright Framework

A UI and API test automation framework for an e-commerce application built with **JavaScript**, **Playwright Test**, and **Docker**. The project focuses on validating critical e-commerce workflows, business rules, API behavior, and cross-browser compatibility.

[![Playwright](https://img.shields.io/badge/Playwright-Test%20Automation-2EAD33?logo=playwright&logoColor=white)](https://playwright.dev/)
[![JavaScript](https://img.shields.io/badge/JavaScript-ES6%2B-F7DF1E?logo=javascript&logoColor=black)](https://developer.mozilla.org/en-US/docs/Web/JavaScript)
[![Docker](https://img.shields.io/badge/Docker-Containerized%20Environment-2496ED?logo=docker&logoColor=white)](https://www.docker.com/)
[![GitHub Actions](https://img.shields.io/badge/GitHub%20Actions-CI%2FCD-2088FF?logo=githubactions&logoColor=white)](https://github.com/features/actions)
[![Playwright Tests](https://github.com/Ali-Ennadafy/QA-Automation-Playwright-Framework/actions/workflows/playwright.yml/badge.svg)](https://github.com/Ali-Ennadafy/QA-Automation-Playwright-Framework/actions/workflows/playwright.yml)

---

## Project Overview

This project implements an automated testing framework for a nopCommerce e-commerce application.

It covers essential customer-facing workflows and backend API operations, with a focus on maintainability, reusable test components, and reliable test execution.

The framework combines:

- UI automation using Playwright.
- API testing using Playwright API capabilities.
- Page Object Model (POM) for reusable UI interactions.
- Data-driven testing for selected product scenarios.
- Docker-based application and database environment.
- GitHub Actions for continuous integration.

## Objectives

The main objectives of this project are to:

- Automate critical e-commerce user journeys.
- Validate expected application behavior and business rules.
- Test API endpoints, filtering, pagination, and error responses.
- Execute UI tests across Chromium, Firefox, and WebKit.
- Organize automation code using reusable components.
- Run automated tests in a Docker-based CI environment.
- Generate test reports and diagnostic artifacts.

## Technology Stack

| Technology | Purpose |
|---|---|
| JavaScript | Programming language |
| Playwright Test | UI and API automation |
| Node.js | JavaScript runtime |
| Page Object Model | UI test architecture |
| Docker Compose | Application and database environment |
| SQL Server | Application database |
| GitHub Actions | CI/CD automation |
| Git | Version control |

## Framework Architecture

The framework follows a modular structure that separates test specifications, page objects, fixtures, test data, and environment configuration.

### Design Principles

- **Separation of concerns:** Test scenarios are separated from page interaction logic.
- **Reusability:** Common UI operations are organized into Page Object classes.
- **Maintainability:** Test files are grouped by feature and API resource.
- **Data-driven testing:** Selected scenarios validate different product configurations.
- **Independent execution:** UI and API tests can be executed separately.
- **Debuggability:** Playwright traces, HTML reports, and CI artifacts support investigation.

## Project Structure

```text
QA-Automation-Playwright-Framework/
|-- .github/
|   |-- scripts/
|   |   |-- Decrypt-Backup.ps1
|   |   |-- Encrypt-Backup.ps1
|   |   |-- decrypt-backup.js
|   |-- workflows/
|       |-- playwright.yml
|-- .vscode/
|   |-- settings.json
|-- docs/
|   |-- Api/
|   |   |-- API-Exploration-Findings.md
|   |   |-- API-Test-Cases.md
|   |-- Automation-Architecture/
|   |   |-- automation-architecture.md
|   |-- Requirements/
|   |   |-- Requirements Baseline.md
|   |   |-- Requirements Template.md
|   |-- Test_Design/
|   |   |-- Test_Design.md
|   |-- Test_Strategy/
|   |   |-- Test-strategy.md
|   |-- product-discovery/
|       |-- Business-Critical Flows.md
|       |-- Integrations-External Dependencies.md
|       |-- Risks-Constraints.md
|       |-- Testable Areas.md
|       |-- actors.md
|       |-- admin-modules.md
|       |-- frontend-modules.md
|       |-- main-business-workflows.md
|       |-- product-overview.md
|-- fixtures/
|   |-- api.fixture.js
|-- nopcommerce-environment/
|   |-- docker-compose.ci.yml
|   |-- docker-compose.test.yml
|   |-- docker-compose.yml
|   |-- plugins.json
|-- pages/
|   |-- CartPage.js
|   |-- CheckoutPage.js
|   |-- LoginPage.js
|   |-- ProductPage.js
|   |-- RegistrationPage.js
|   |-- SearchPage.js
|   |-- WishlistPage.js
|-- test-data/
|   |-- userData.js
|-- tests/
|   |-- API/
|   |   |-- categories/CategoriesTest.spec.js
|   |   |-- customers/CustomersTest.spec.js
|   |   |-- logs/LogsTest.spec.js
|   |   |-- manufacturers/ManufacturersTest.spec.js
|   |   |-- orders/OrdersTest.spec.js
|   |   |-- products/ProductsTest.spec.js
|   |   |-- shipments/ShipmentsTest.spec.js
|   |-- ui/
|       |-- cart/
|       |   |-- CartQuantityTest.spec.js
|       |   |-- CartTest.spec.js
|       |-- checkout/CheckoutTest.spec.js
|       |-- home.spec.js
|       |-- login/LoginTest.spec.js
|       |-- product/ProductTest.spec.js
|       |-- registration/RegistrationTest.spec.js
|       |-- search/SearchTest.spec.js
|       |-- wishlist/WishlistTest.spec.js
|-- .env.example
|-- .gitignore
|-- package.json
|-- package-lock.json
|-- playwright.config.js
|-- README.md


## Test Coverage

The framework currently contains **48 unique test cases**, resulting in **78 test executions** across UI and API testing.

### UI Testing

UI tests validate critical customer-facing workflows.

| Area | Covered scenarios |
|---|---|
| Home | Home page loading |
| Registration | Successful user registration |
| Login | Valid login, invalid credentials, logout |
| Product | Product details and product configuration |
| Cart | Removing products and updating quantities |
| Checkout | Configured product checkout workflow |
| Search | Product search and no-results behavior |
| Wishlist | Adding configured products to wishlist |

UI tests are configured to run against:

- Chromium
- Firefox
- WebKit

The UI suite contains 15 distinct test cases. Running these tests across Chromium, Firefox, and WebKit produces 45 UI test executions.

### API Testing

API tests validate the following resources:

| API Resource | Test Cases |
|---|---:|
| Categories | 5 |
| Customers | 4 |
| Logs | 6 |
| Manufacturers | 3 |
| Orders | 5 |
| Products | 5 |
| Shipments | 5 |
| **Total** | **33** |

Coverage includes:

- Retrieving resources.
- Retrieving individual records by ID.
- Filtering and pagination.
- Price-range and keyword filtering.
- Validation of invalid input.
- Expected empty results.
- Handling non-existing resources.

## Verified Test Execution

The latest reported full GitHub Actions execution completed successfully.

| Test Group | Executions | Result |
|---|---:|---|
| Chromium UI | 15 | Passed |
| Firefox UI | 15 | Passed |
| WebKit UI | 15 | Passed |
| API | 33 | Passed |
| **Total** | **78** | **Passed** |

```text
Running 78 tests using 1 worker

78 passed (2.8m)
```

**Result: 78 passed, 0 failed.**

These results represent the current automated test suite, not complete coverage of every possible application scenario.

## Business Rule Validation

The framework includes product configuration and cart validation.

One example is the Build Your Own Computer product scenario.

The test validates selected product attributes, expected pricing, quantity, and cart subtotal.

Example expected calculation:

| Item | Expected value |
|---|---:|
| Configured unit price | $285 |
| Quantity | 2 |
| Expected subtotal | $570 |

This helps verify that product configuration and cart calculations behave as expected.

## Test Environment

The project uses a Docker-based nopCommerce environment with SQL Server.

The local application is configured to use:

```text
http://127.0.0.1:8080
```

The base URL can be overridden using the `BASE_URL` environment variable.

The CI environment uses a separate Docker Compose configuration and application port.

## Playwright Configuration

The framework uses the following execution settings:

- **Browser projects:** Chromium, Firefox, and WebKit for UI tests, plus a separate API project.
- **Workers:** 1, with fully parallel execution disabled.
- **Retries:** 0 locally and 2 in CI.
- **Reporter:** HTML.
- **Trace:** Captured on the first retry.

## Getting Started

### Prerequisites

Install the following tools:

- Node.js (LTS recommended)
- npm
- Git
- Docker Desktop

### 1. Clone the repository

```bash
git clone https://github.com/Ali-Ennadafy/QA-Automation-Playwright-Framework.git
```

```bash
cd QA-Automation-Playwright-Framework
```

### 2. Install dependencies

```bash
npm ci
```

### 3. Install Playwright browsers

```bash
npx playwright install
```

On Linux CI environments, browser dependencies can be installed using:

```bash
npx playwright install --with-deps
```

### 4. Configure environment variables

Create your local `.env` file from the example:

```powershell
Copy-Item .env.example .env
```

Set the required `MSSQL_SA_PASSWORD` value in `.env` before starting Docker.

Do not commit real credentials or secret values.

### 5. Start the local Docker environment

```bash
docker compose --env-file .env -p nopcommerce-local -f nopcommerce-environment/docker-compose.yml up -d
```

Wait until the application is ready before running UI tests.

The default local application URL is:

```text
http://127.0.0.1:8080
```

## Running Tests

### Run the complete test suite

```bash
npx playwright test
```

### Run UI tests

```bash
npx playwright test tests/ui
```

### Run API tests

```bash
npx playwright test tests/API
```

### Run UI tests in a specific browser

```bash
npx playwright test --project=chromium
```

```bash
npx playwright test --project=firefox
```

```bash
npx playwright test --project=webkit
```

### Run tests in headed mode

```bash
npx playwright test --headed
```

### List discovered tests without executing them

```bash
npx playwright test --list
```

### View the HTML report

```bash
npx playwright show-report
```

## Continuous Integration (CI/CD)

The project uses GitHub Actions to automate test execution on pushes and pull requests targeting the `main` and `master` branches.

Workflow file:

```text
.github/workflows/playwright.yml
```

### CI Pipeline Overview

The workflow performs the following operations:

1. Checks out the repository.
2. Sets up Node.js.
3. Installs project dependencies.
4. Installs Playwright browsers and required system dependencies.
5. Downloads the encrypted database backup.
6. Verifies the backup checksum.
7. Decrypts the backup using a GitHub Actions secret.
8. Starts the SQL Server container.
9. Restores the database for CI testing.
10. Starts the nopCommerce application.
11. Checks application readiness.
12. Runs the checkout isolation check.
13. Executes the complete Playwright test suite.
14. Collects diagnostic information when needed.
15. Uploads the HTML report and test artifacts.

The checkout isolation check is configured with `continue-on-error: true`. It is a diagnostic check and does not determine the overall CI job result by itself. The complete Playwright test suite runs in the following step.

### CI Security

Sensitive configuration is handled through GitHub Actions Secrets.

The workflow uses:

- `MSSQL_SA_PASSWORD`
- `BACKUP_ENCRYPTION_KEY`

Secret values are not stored in the repository.

### Test Artifacts

The workflow uploads:

- Playwright HTML report.
- Test results and diagnostic artifacts.

Artifacts are configured with a 30-day retention period.

## Test Documentation

The `docs/` directory contains supporting QA documentation, including:

- Product overview and discovery.
- Application actors and modules.
- Business-critical workflows.
- Testable areas.
- Risks and external dependencies.
- Requirements baseline.
- Test strategy and test design.
- API exploration findings and API test cases.
- Automation architecture.

This documentation supports the test automation work with a structured QA approach.

## Roadmap

### Implemented

- [x] Playwright project setup.
- [x] UI automation using Page Object Model.
- [x] API automation.
- [x] Cross-browser test configuration.
- [x] Data-driven product scenarios.
- [x] Docker-based test environment.
- [x] GitHub Actions CI workflow.
- [x] Encrypted database backup handling in CI.
- [x] HTML reporting and test artifacts.
- [x] Successful full-suite CI execution.

### Future Improvements

- [ ] Expand UI and API scenario coverage.
- [ ] Add more negative and boundary-value scenarios.
- [ ] Improve test data management and isolation.
- [ ] Add additional accessibility checks.
- [ ] Improve reporting and failure diagnostics.
- [ ] Add visual regression testing where appropriate.

## Project Status

**Core Framework Implemented — Ongoing Improvements.**

The core UI and API automation framework is implemented, and the Docker-based CI pipeline has successfully executed the current suite of 48 unique test cases across 78 test executions.

Further improvements will focus on expanding coverage, improving maintainability, and strengthening test diagnostics.

## Author

**Ali Ennadafy**

Junior QA Automation Engineer

- GitHub: [Ali-Ennadafy](https://github.com/Ali-Ennadafy)
- LinkedIn: [Ali Ennadafy](https://www.linkedin.com/in/ali-ennadafy/)

*This project is developed as a practical QA Automation portfolio project, demonstrating test design, UI and API automation, framework organization, and CI/CD integration.*
