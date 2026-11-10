
import { test as base, request } from '@playwright/test';

export const test = base.extend({
    apiContext: async ({}, use) => {
        const apiContext = await request.newContext({
            baseURL:
                process.env.API_BASE_URL ||
                'https://nopcommercerestapi.onrender.com',

            extraHTTPHeaders: {
                Accept: 'application/json',
            },

            timeout: 90000,
        });

        await use(apiContext);

        await apiContext.dispose();
    },
});

export { expect } from '@playwright/test';

