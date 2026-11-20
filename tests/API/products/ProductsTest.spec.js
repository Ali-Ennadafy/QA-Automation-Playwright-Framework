
import { test, expect } from '../../../fixtures/api.fixture.js';

test.describe('Products API', () => {

    test.setTimeout(120000);
    test('API-P01: Should retrieve products using default parameters', async ({ apiContext }) => {

        const response = await apiContext.get('/api/rest/products');

        expect(response.status()).toBe(200);

        const responseBody = await response.json();

        expect(responseBody.Items).toHaveLength(20);
        expect(responseBody.TotalCount).toBeGreaterThan(0);
        expect(responseBody.TotalPages).toBeGreaterThan(0);
    });

    test('API-P02: Should retrieve products using pagination', async ({ apiContext }) => {
        const response = await apiContext.get('/api/rest/products?pageIndex=1&pageSize=20');

        expect(response.status()).toBe(200);

        const responseBody = await response.json();

        expect(responseBody.PageIndex).toBe(1);
        expect(responseBody.PageSize).toBe(20);
        expect(responseBody.Items).toHaveLength(20);
    });

    test('API-P03: Should filter products by keyword', async ({ apiContext }) => {
        const response = await apiContext.get('/api/rest/products?keywords=Apple');

        expect(response.status()).toBe(200);

        const responseBody = await response.json();

        expect(responseBody.TotalCount).toBe(3);
        expect(responseBody.Items.length).toBe(3);
        
        for (const product of responseBody.Items) {
            expect(product.Name.toLowerCase()).toContain('apple');
        }
    });

    test('API-P04: Should return empty results when no products match the keyword', async ({ apiContext }) => {
        const response = await apiContext.get(
            '/api/rest/products?keywords=XYZ123NOTFOUND'
        );

        expect(response.status()).toBe(200);

        const responseBody = await response.json();

        expect(responseBody.Items).toHaveLength(0);
        expect(responseBody.TotalCount).toBe(0);
    });

    test('API-P05: Should filter products by price range', async ({ apiContext }) => {
        const response = await apiContext.get(
            '/api/rest/products?priceMin=500&priceMax=800'
        );

        expect(response.status()).toBe(200);

        const responseBody = await response.json();

        expect(responseBody.Items.length).toBeGreaterThan(0);

        for (const product of responseBody.Items) {
            expect(product.Price).toBeGreaterThanOrEqual(500);
            expect(product.Price).toBeLessThanOrEqual(800);
        }
    });

});
