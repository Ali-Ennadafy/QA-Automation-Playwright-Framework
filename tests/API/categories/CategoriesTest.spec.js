import { test, expect } from '../../../fixtures/api.fixture.js';

test.describe('Categories API', () => {

    test('API-C01: Should retrieve all categories using default parameters', async ({ apiContext }) => {
        const response = await apiContext.get('/api/rest/categories');

        expect(response.status()).toBe(200);

        const responseBody = await response.json();

        expect(responseBody.Items).toHaveLength(16);
        expect(responseBody.TotalCount).toBe(16);
    });

    test('API-C02: Should filter categories by name', async ({ apiContext }) => {
        const response = await apiContext.get(
            '/api/rest/categories?name=Computers'
        );

        expect(response.status()).toBe(200);

        const responseBody = await response.json();

        expect(responseBody.Items.length).toBeGreaterThan(0);
        expect(
            responseBody.Items.some(category => category.Name === 'Computers')
        ).toBe(true);
    });

    test('API-C03: Should return empty results when no category matches the name', async ({ apiContext }) => {
        const response = await apiContext.get(
            '/api/rest/categories?name=XYZ123NOTFOUND'
        );

        expect(response.status()).toBe(200);

        const responseBody = await response.json();

        expect(responseBody.Items).toHaveLength(0);
        expect(responseBody.TotalCount).toBe(0);
    });

    test('API-C04: Should retrieve a category by ID', async ({ apiContext }) => {
        const response = await apiContext.get('/api/rest/categories/1');

        expect(response.status()).toBe(200);

        const responseBody = await response.json();

        expect(responseBody.Id).toBe(1);
        expect(responseBody.Name).toBe('Computers');
    });

    test('API-C05: Should return 404 when category ID does not exist', async ({ apiContext }) => {
        const response = await apiContext.get('/api/rest/categories/999999');

        expect(response.status()).toBe(404);
    });

});