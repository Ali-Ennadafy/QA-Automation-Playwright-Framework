import { test, expect } from '../../../fixtures/api.fixture.js';

test.describe('Manufacturers API', () => {

    test('API-M01: Should retrieve all manufacturers using default parameters', async ({ apiContext }) => {
        const response = await apiContext.get('/api/rest/manufacturers');

        expect(response.status()).toBe(200);

        const responseBody = await response.json();

        expect(responseBody.Items).toHaveLength(3);
        expect(responseBody.TotalCount).toBe(3);
    });

    test('API-M02: Should retrieve a manufacturer by ID', async ({ apiContext }) => {
        const response = await apiContext.get('/api/rest/manufacturers/1');

        expect(response.status()).toBe(200);

        const responseBody = await response.json();

        expect(responseBody.Id).toBe(1);
        expect(responseBody.Name).toBe('Apple');
    });

    test('API-M03: Should return 404 when manufacturer ID does not exist', async ({ apiContext }) => {
        const response = await apiContext.get('/api/rest/manufacturers/999999');

        expect(response.status()).toBe(404);
    });

});