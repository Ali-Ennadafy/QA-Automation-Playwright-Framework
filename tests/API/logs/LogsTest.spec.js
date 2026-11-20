import { test, expect } from '../../../fixtures/api.fixture.js';

test.describe('Logs API', () => {

    test.setTimeout(120000);

    test('API-L01: Should retrieve logs using default parameters', async ({ apiContext }) => {
        const response = await apiContext.get('/api/rest/logs');

        expect(response.status()).toBe(200);

        const responseBody = await response.json();

        expect(responseBody.Items).toHaveLength(20);
        expect(responseBody.TotalCount).toBeGreaterThan(0);
    });

    test('API-L02: Should retrieve logs using pagination', async ({ apiContext }) => {
        const response = await apiContext.get(
            '/api/rest/logs?pageIndex=1&pageSize=20'
        );

        expect(response.status()).toBe(200);

        const responseBody = await response.json();

        expect(responseBody.PageIndex).toBe(1);
        expect(responseBody.PageSize).toBe(20);
        expect(responseBody.Items).toHaveLength(20);
    });

    test('API-L03: Should filter logs by log level ID', async ({ apiContext }) => {
        const response = await apiContext.get(
            '/api/rest/logs?logLevelId=40'
        );

        expect(response.status()).toBe(200);

        const responseBody = await response.json();

        expect(responseBody.Items.length).toBeGreaterThan(0);

        for (const log of responseBody.Items) {
            expect(log.LogLevelId).toBe(40);
        }
    });

    test('API-L04: Should filter logs by message', async ({ apiContext }) => {
        const response = await apiContext.get(
            '/api/rest/logs?message=Application%20started'
        );

        expect(response.status()).toBe(200);

        const responseBody = await response.json();

        expect(responseBody.Items.length).toBeGreaterThan(0);
        expect(responseBody.TotalCount).toBeGreaterThan(0);
        expect(responseBody.TotalCount).toBeLessThan(614);
        
        for (const log of responseBody.Items) {
            expect(log.ShortMessage).toContain('Application started');
        }
    });

    test('API-L05: Should return 400 when log level ID is invalid', async ({ apiContext }) => {
        const response = await apiContext.get(
            '/api/rest/logs?logLevelId=999'
        );

        expect(response.status()).toBe(400);
    });

    

test('API-L06: Should filter logs by date range', async ({ apiContext }) => {
    // API returns CreatedOnUtc without an explicit timezone.
    // Interpret timezone-less values as UTC.
    const parseUtc = (value) => {
        const hasTimezone = /(?:Z|[+-]\d{2}:\d{2})$/i.test(value);
        return new Date(hasTimezone ? value : `${value}Z`);
    };

    // Get one existing log to derive a valid date range.
    const baselineResponse = await apiContext.get(
        '/api/rest/logs?pageSize=1'
    );

    expect(baselineResponse.status()).toBe(200);

    const baselineBody = await baselineResponse.json();
    const sampleDate = parseUtc(baselineBody.Items[0].CreatedOnUtc);

    expect(Number.isNaN(sampleDate.getTime())).toBe(false);

    // Build UTC boundaries for that log's calendar day.
    const fromUtc = new Date(Date.UTC(
        sampleDate.getUTCFullYear(),
        sampleDate.getUTCMonth(),
        sampleDate.getUTCDate()
    )).toISOString();

    const toUtc = new Date(Date.UTC(
        sampleDate.getUTCFullYear(),
        sampleDate.getUTCMonth(),
        sampleDate.getUTCDate(),
        23, 59, 59, 999
    )).toISOString();

    const response = await apiContext.get(
        `/api/rest/logs?fromUtc=${encodeURIComponent(fromUtc)}&toUtc=${encodeURIComponent(toUtc)}`
    );

    expect(response.status()).toBe(200);

    const responseBody = await response.json();

    expect(responseBody.Items.length).toBeGreaterThan(0);

    for (const log of responseBody.Items) {
        const logDate = parseUtc(log.CreatedOnUtc).getTime();

        expect(logDate).toBeGreaterThanOrEqual(Date.parse(fromUtc));
        expect(logDate).toBeLessThanOrEqual(Date.parse(toUtc));
    }
});
});
