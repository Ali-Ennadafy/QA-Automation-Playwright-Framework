import { test, expect } from '../../../fixtures/api.fixture.js';

test.describe('Orders API', () => {

    test.setTimeout(120000);

    test('API-O01: Should retrieve orders using default parameters', async ({ apiContext }) => {
        const response = await apiContext.get('/api/rest/orders');

        expect(response.status()).toBe(200);

        const responseBody = await response.json();

        expect(responseBody.Items).toHaveLength(5);
        expect(responseBody.TotalCount).toBeGreaterThan(0);
    });

    test('API-O02: Should retrieve orders using pagination', async ({ apiContext }) => {
        const response = await apiContext.get(
            '/api/rest/orders?pageIndex=1&pageSize=2'
        );

        expect(response.status()).toBe(200);

        const responseBody = await response.json();

        expect(responseBody.PageIndex).toBe(1);
        expect(responseBody.PageSize).toBe(2);
        expect(responseBody.Items).toHaveLength(2);
    });

    test('API-O03: Should retrieve an order by ID', async ({ apiContext }) => {
        const response = await apiContext.get('/api/rest/orders/1');

        expect(response.status()).toBe(200);

        const responseBody = await response.json();

        expect(responseBody.Id).toBe(1);
        expect(responseBody.OrderTotal).toBeGreaterThan(0);
    });

    test('API-O04: Should return 404 when order ID does not exist', async ({ apiContext }) => {
        const response = await apiContext.get('/api/rest/orders/999999');

        expect(response.status()).toBe(404);
    });

    test('API-O05: Should retrieve the last page of orders', async ({ apiContext }) => {
        const response = await apiContext.get(
            '/api/rest/orders?pageIndex=2&pageSize=2'
        );

        expect(response.status()).toBe(200);

        const responseBody = await response.json();

        expect(responseBody.PageIndex).toBe(2);
        expect(responseBody.PageSize).toBe(2);
        expect(responseBody.Items).toHaveLength(1);
    });

});