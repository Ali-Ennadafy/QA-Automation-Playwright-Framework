import { test, expect } from '../../../fixtures/api.fixture.js';

test.describe('Customers API', () => {
    test.setTimeout(120000);

    test('API-CU01: Should retrieve customers using default parameters', async ({ apiContext }) => {
        const response = await apiContext.get('/api/rest/customers');

        expect(response.status()).toBe(200);

        const responseBody = await response.json();

        expect(responseBody.Items).toHaveLength(20);
        expect(responseBody.TotalCount).toBeGreaterThan(0);
    });

    test('API-CU02: Should retrieve a customer by ID', async ({ apiContext }) => {
        const response = await apiContext.get('/api/rest/customers/579');

        expect(response.status()).toBe(200);

        const responseBody = await response.json();

        expect(responseBody.Id).toBe(579);
    });

    test('API-CU03: Should return 404 when customer ID does not exist', async ({ apiContext }) => {
        const response = await apiContext.get('/api/rest/customers/999999');

        expect(response.status()).toBe(404);
    });

    test('API-CU04: Should retrieve addresses for a customer', async ({ apiContext }) => {
        const response = await apiContext.get(
            '/api/rest/customers/579/addresses'
        );

        expect(response.status()).toBe(200);

        const responseBody = await response.json();

        expect(responseBody).toEqual([]);
    });

});