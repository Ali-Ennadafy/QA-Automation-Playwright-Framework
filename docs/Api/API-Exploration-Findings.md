# API Exploration Findings

## 1. Swagger Documentation Gaps

| ID | Finding | Description |
|---|---|---|
| DOC-01 | Response naming mismatch | Swagger uses camelCase, while actual API responses use PascalCase. |
| DOC-02 | Missing HTTP response documentation | Some endpoints return 400, 401, or 404 responses that are not documented in Swagger. |

## 2. Data Consistency Observations

| ID | Observation | Details | Status |
|---|---|---|---|
| DATA-01 | Order and Shipment status mismatch | Order 5 has status `Delivered`, while Shipment 3 has `ShippedDateUtc = null` despite having a DeliveryDateUtc. | Requires investigation |

## 3. Authentication Findings

| ID | Finding | Details |
|---|---|---|
| AUTH-01 | Shipment shipping endpoint requires authentication | `POST /api/rest/shipments/{id}/ship` returns 401 when no valid API Key or Bearer Token is provided. |

## 4. Notes

- These findings were identified during exploratory API testing.
- No confirmed functional defect has been established from these observations.
- The Order/Shipment date inconsistency requires further investigation before classifying it as a defect.