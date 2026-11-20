import { test, expect } from '../../../fixtures/api.fixture.js';

test.describe('Shipments API', () => {

    test.setTimeout(120000);

    test('API-S01: Should return 400 when order ID is missing', async ({ apiContext }) => {
        const response = await apiContext.get('/api/rest/shipments');

        expect(response.status()).toBe(400);
    });

    test('API-S02: Should return empty shipments for an order with no shipments', async ({ apiContext }) => {
        const response = await apiContext.get('/api/rest/shipments?orderId=1');

        expect(response.status()).toBe(200);

        const responseBody = await response.json();

        expect(responseBody.Items).toEqual([]);
        expect(responseBody.TotalCount).toBe(0);
        expect(responseBody.TotalPages).toBe(0);
    });

    test('API-S03: Should return shipments for an order with existing shipments', async ({ apiContext }) => {
        const response = await apiContext.get('/api/rest/shipments?orderId=5');

        expect(response.status()).toBe(200);

        const responseBody = await response.json();

        expect(responseBody.Items.length).toBeGreaterThan(0);
        expect(responseBody.TotalCount).toBeGreaterThan(0);
        for (const shipment of responseBody.Items) {
            expect(shipment.OrderId).toBe(5);
        }
        expect(responseBody.Items[0].Id).toBe(3);
    });

    test('API-S04: Should retrieve a shipment by ID', async ({ apiContext }) => {
        const response = await apiContext.get('/api/rest/shipments/3');

        expect(response.status()).toBe(200);

        const responseBody = await response.json();

        expect(responseBody.Id).toBe(3);
    });

    test('API-S05: Should return 404 for a non-existing shipment ID', async ({ apiContext }) => {
        const response = await apiContext.get('/api/rest/shipments/999999');

        expect(response.status()).toBe(404);
    });
});