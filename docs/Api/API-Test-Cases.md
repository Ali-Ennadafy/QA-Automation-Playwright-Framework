# API Test Cases – nopCommerce REST API

## 1. Document Information

| Field | Details |
|---|---|
| Project | nopCommerce REST API Testing |
| Document | API Test Cases |
| API Type | REST API |
| Test Approach | Exploratory Testing + Functional API Testing |
| Test Environment | nopCommerce REST API Sandbox |
| Status | Initial Test Case Design |
| Automation Status | Not Automated |

---

## 2. Objective

The objective of this document is to define functional API test cases for the nopCommerce REST API.

The test cases are based on the endpoints and behaviors explored during API testing. They cover:

- Products
- Categories
- Manufacturers
- Customers
- Logs
- Orders
- Shipments

The purpose is to validate HTTP responses, response structure, data accuracy, filtering, pagination, input validation, and authentication behavior.

## 3. Test Scope

### In Scope

- HTTP status code validation.
- Response body and JSON structure validation.
- Pagination behavior.
- Search and filtering functionality.
- Resource retrieval by ID.
- Handling of non-existing resources.
- Query parameter validation.
- Authentication requirements for protected endpoints.
- Basic data consistency checks.

### Out of Scope

- Successful execution of protected POST/PATCH/DELETE operations.
- Load and stress testing.
- Security penetration testing.
- Full end-to-end order creation and checkout workflows.
- Validation of administrative operations requiring privileged credentials.

---

## 4. Test Environment

| Component | Details |
|---|---|
| Application | nopCommerce 5.00 |
| API Documentation | Swagger UI |
| API Base URL | `https://nopcommercerestapi.onrender.com` |
| Request Format | JSON |
| Response Format | JSON |
| Authentication | API Key / Bearer Token for protected operations |
| Test Tool | API client / Swagger UI |

**Note:** The sandbox is experimental and its data may be reset periodically. Test cases relying on specific IDs, record counts, or existing data should be revalidated before execution.

---

## 5. Test Cases

### 5.1 Products API

Endpoint: `GET /api/rest/products`

| Test Case ID | Test Scenario | Test Steps / Input | Expected Result |
|---|---|---|---|
| API-P01 | Retrieve products using default parameters | Send GET request to `/api/rest/products` | HTTP 200. Response contains 20 products by default, with valid pagination information. |
| API-P02 | Retrieve the second page of products | Send GET request with `pageIndex=1&pageSize=20` | HTTP 200. Response contains the second page of products with correct pagination metadata. |
| API-P03 | Search products by keyword | Send GET request with `keywords=Apple` | HTTP 200. Three matching products are returned based on the explored dataset. |
| API-P04 | Search using a non-existing keyword | Send GET request with `keywords=XYZ123NOTFOUND` | HTTP 200. `Items` is empty and `TotalCount` is 0. |
| API-P05 | Filter products by price range | Send GET request with `priceMin=500&priceMax=800` | HTTP 200. All returned products have prices between 500 and 800. |

### 5.2 Categories API

Endpoint: `GET /api/rest/categories`

| Test Case ID | Test Scenario | Test Steps / Input | Expected Result |
|---|---|---|---|
| API-C01 | Retrieve all categories | Send GET request to `/api/rest/categories` | HTTP 200. Categories are returned with valid response structure. |
| API-C02 | Search category by name | Send GET request with `name=Computers` | HTTP 200. The matching category is returned. |
| API-C03 | Retrieve a non-existing category | Send GET request to `/api/rest/categories/999999` | HTTP 404. A resource-not-found response is returned. |

### 5.3 Manufacturers API

Endpoint: `GET /api/rest/manufacturers`

| Test Case ID | Test Scenario | Test Steps / Input | Expected Result |
|---|---|---|---|
| API-M01 | Retrieve all manufacturers | Send GET request to `/api/rest/manufacturers` | HTTP 200. Three manufacturers are returned based on the explored dataset. |
| API-M02 | Retrieve manufacturer by valid ID | Send GET request to `/api/rest/manufacturers/1` | HTTP 200. Manufacturer details are returned. The explored record corresponds to Apple. |
| API-M03 | Retrieve a non-existing manufacturer | Send GET request to `/api/rest/manufacturers/999999` | HTTP 404. A resource-not-found response is returned. |

### 5.4 Customers API

Endpoint: `GET /api/rest/customers`

| Test Case ID | Test Scenario | Test Steps / Input | Expected Result |
|---|---|---|---|
| API-CU01 | Retrieve customers using default pagination | Send GET request to `/api/rest/customers?pageIndex=0&pageSize=20` | HTTP 200. A maximum of 20 customer records is returned with pagination metadata. |
| API-CU02 | Retrieve customer by valid ID | Send GET request to `/api/rest/customers/579` | HTTP 200. Customer details are returned for the requested ID. |
| API-CU03 | Retrieve a non-existing customer | Send GET request to `/api/rest/customers/999999` | HTTP 404. A resource-not-found response is returned. |
| API-CU04 | Retrieve addresses for an existing customer | Send GET request to `/api/rest/customers/579/addresses` | HTTP 200. The endpoint returns an address collection. The explored customer currently has an empty collection. |

### 5.5 Logs API

Endpoint: `GET /api/rest/logs`

| Test Case ID | Test Scenario | Test Steps / Input | Expected Result |
|---|---|---|---|
| API-L01 | Retrieve logs using default parameters | Send GET request to `/api/rest/logs` | HTTP 200. Logs are returned with valid pagination metadata. |
| API-L02 | Filter logs by log level | Send GET request with `logLevelId=40` | HTTP 200. All returned logs have `LogLevelId` equal to 40. |
| API-L03 | Search logs by message | Send GET request with `message=Application started` | HTTP 200. Returned logs match the requested message. |
| API-L04 | Filter logs using an invalid log level | Send GET request with `logLevelId=999` | HTTP 400. The API returns a validation error indicating an unknown log level identifier. |
| API-L05 | Filter logs by date range | Send GET request with `fromUtc` and `toUtc` parameters | HTTP 200. Returned logs fall within the specified date range. |

### 5.6 Orders API

Endpoint: `GET /api/rest/orders`

| Test Case ID | Test Scenario | Test Steps / Input | Expected Result |
|---|---|---|---|
| API-O01 | Retrieve all orders | Send GET request to `/api/rest/orders?pageIndex=0&pageSize=20` | HTTP 200. Orders are returned with valid pagination metadata. The explored dataset contains five orders. |
| API-O02 | Retrieve the second page of orders | Send GET request with `pageIndex=1&pageSize=2` | HTTP 200. Two orders are returned, corresponding to IDs 3 and 2 in the explored dataset. |
| API-O03 | Retrieve the third page of orders | Send GET request with `pageIndex=2&pageSize=2` | HTTP 200. One order is returned, corresponding to ID 1 in the explored dataset. |
| API-O04 | Retrieve order details by valid ID | Send GET request to `/api/rest/orders/1` | HTTP 200. Complete order details are returned, including order items, billing address, shipping address, and order totals. |
| API-O05 | Retrieve a non-existing order | Send GET request to `/api/rest/orders/999999` | HTTP 404. A resource-not-found response is returned. |

### 5.7 Shipments API

Endpoint: `GET /api/rest/shipments`

| Test Case ID | Test Scenario | Test Steps / Input | Expected Result |
|---|---|---|---|
| API-S01 | Retrieve shipments without the required order ID | Send GET request to `/api/rest/shipments` without query parameters | HTTP 400. The API returns an error indicating that `orderId` is required. |
| API-S02 | Retrieve shipments for an order without shipments | Send GET request with `orderId=1` | HTTP 200. An empty shipment collection is returned for the explored dataset. |
| API-S03 | Retrieve shipments for an order with an existing shipment | Send GET request with `orderId=5` | HTTP 200. One shipment is returned for the explored dataset. |
| API-S04 | Retrieve shipment details by valid ID | Send GET request to `/api/rest/shipments/3` | HTTP 200. Shipment details and associated shipment items are returned. |
| API-S05 | Attempt to ship an existing shipment without authentication | Send POST request to `/api/rest/shipments/3/ship` without API Key or Bearer Token | HTTP 401. The API rejects the unauthenticated request and indicates that authentication is required. |

---

## 6. Test Data Considerations

Some test cases use IDs and record counts observed during exploratory testing.

| Resource | Test Data | Purpose |
|---|---|---|
| Product | Keyword: `Apple` | Search validation |
| Product | Keyword: `XYZ123NOTFOUND` | No-results validation |
| Product | Price range: 500–800 | Price filtering |
| Category | ID: `1` | Existing category |
| Category | ID: `999999` | Non-existing category |
| Manufacturer | ID: `1` | Existing manufacturer |
| Manufacturer | ID: `999999` | Non-existing manufacturer |
| Customer | ID: `579` | Existing customer |
| Customer | ID: `999999` | Non-existing customer |
| Logs | `logLevelId=40` | Log-level filtering |
| Logs | `logLevelId=999` | Invalid log-level validation |
| Orders | IDs: `1`, `2`, `3` | Order retrieval and pagination |
| Orders | ID: `999999` | Non-existing order |
| Shipments | `orderId=1` | Order without shipment |
| Shipments | `orderId=5` | Order with shipment |
| Shipments | ID: `3` | Existing shipment |

**Important:** These values represent the dataset observed during exploration. They must not be treated as permanent test data because the sandbox may reset or change.

---

## 7. Execution Status

The following table is intended to track test execution.

| Status | Description |
|---|---|
| Not Executed | Test case has not been executed. |
| Passed | Actual result matches the expected result. |
| Failed | Actual result differs from the expected result. |
| Blocked | Test execution cannot proceed due to an external dependency or limitation. |
| Needs Investigation | The result requires further analysis before a final conclusion. |

### Execution Summary

| Metric | Value |
|---|---:|
| Total Test Cases | 29 |
| Passed | Not yet recorded |
| Failed | Not yet recorded |
| Blocked | Not yet recorded |
| Not Executed | 29 |

---

## 8. Automation Strategy

The test cases will be automated using the existing JavaScript-based Playwright framework.

Planned automation coverage:

- API requests using Playwright `APIRequestContext`.
- Response status code assertions.
- JSON response structure validation.
- Pagination and filtering assertions.
- Positive and negative scenarios.
- Reusable API test utilities and configuration.
- Integration with the existing Playwright reporting workflow.

Authentication-dependent operations that modify shared sandbox data will remain outside the initial automation scope unless a dedicated test environment and authorized credentials are available.

---

## 9. Notes and Limitations

1. The test cases are based on observed API behavior during exploratory testing.
2. The sandbox may reset its data, so data-dependent assertions must be reviewed before execution.
3. HTTP response documentation in Swagger does not always include all observed status codes.
4. Some API responses use PascalCase property names, while Swagger examples show camelCase.
5. The shipment operation requires authentication; successful shipment mutation has not been tested.
6. No confirmed functional defect has been established solely from these test cases.

---

## 10. Conclusion

This document defines an initial set of 29 functional API test cases covering seven major nopCommerce API resources.

It provides a structured foundation for the next phase: implementing automated API tests, validating actual responses against expected behavior, and integrating API coverage into the existing Playwright automation framework.