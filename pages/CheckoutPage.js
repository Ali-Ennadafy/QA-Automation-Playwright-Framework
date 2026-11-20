const { expect } = require('@playwright/test');

export class CheckoutPage {
    constructor(page) {
        this.page = page;

        // Billing address locators
        this.firstNameInput = page.locator('#BillingNewAddress_FirstName');
        this.lastNameInput = page.locator('#BillingNewAddress_LastName');
        this.emailInput = page.locator('#BillingNewAddress_Email');
        this.countryDropdown = page.locator('#BillingNewAddress_CountryId');
        this.stateDropdown = page.locator('#BillingNewAddress_StateProvinceId');
        this.cityInput = page.locator('#BillingNewAddress_City');
        this.address1Input = page.locator('#BillingNewAddress_Address1');
        this.zipPostalCodeInput = page.locator('#BillingNewAddress_ZipPostalCode');
        this.phoneNumberInput = page.locator('#BillingNewAddress_PhoneNumber');

        // Billing continue button
        this.billingContinueButton = page
            .locator('#billing-buttons-container')
            .getByRole('button', {
                name: 'Continue',
                exact: true
            });

        // Shipping method locators
        this.shippingMethodSection = page.locator('#shipping-methods-form');
        this.groundShipping = page.locator('#shippingoption_0');

        this.shippingContinueButton = page
            .locator('#shipping-method-buttons-container')
            .getByRole('button', {
                name: 'Continue',
                exact: true
            });

        // Payment method locators
        this.checkMoneyOrder = page.locator('#paymentmethod_0');

        this.paymentMethodContinueButton = page
            .locator('#payment-method-buttons-container')
            .getByRole('button', {
                name: 'Continue',
                exact: true
            });

        // Payment information locators
        this.paymentInfoContinueButton = page
            .locator('#payment-info-buttons-container')
            .getByRole('button', {
                name: 'Continue',
                exact: true
            });

        // Confirm order locators
        this.confirmOrderButton = page
            .locator('#confirm-order-buttons-container')
            .getByRole('button', {
                name: 'Confirm',
                exact: true
            });

        this.confirmOrderSection = page.locator(
            '#checkout-step-confirm-order'
        );

        // Order success locators
        this.orderSuccessMessage = page.getByText(
            'Your order has been successfully processed!'
        );

        this.orderNumber = page.locator('.order-number');
    }

    // Billing address
    async fillBillingAddress() {
        await this.firstNameInput.fill('Ali');
        await this.lastNameInput.fill('Test');
        await this.emailInput.fill('ali.qa.automation@example.com');

        await this.countryDropdown.selectOption({ label: 'Morocco' });
        await this.stateDropdown.selectOption({ label: 'Safi' });

        await this.cityInput.fill('Safi');
        await this.address1Input.fill('Test Address');
        await this.zipPostalCodeInput.fill('46000');
        await this.phoneNumberInput.fill('0612345678');
    }

    // Continue from billing address
    async continueFromBillingAddress() {
        await this.billingContinueButton.waitFor({
            state: 'visible'
        });

        await this.billingContinueButton.click();

        await this.page.waitForURL(/#opc-shipping_method/);

        await expect(this.shippingMethodSection).toBeVisible({
            timeout: 15000
        });
    }

    // Shipping method
    async selectShippingMethod() {
        await expect(this.shippingMethodSection).toBeVisible({
            timeout: 15000
        });

        await this.groundShipping.check();

        await this.shippingContinueButton.click();

        await expect(this.checkMoneyOrder).toBeVisible({
            timeout: 15000
        });
    }

    // Payment method
    async selectPaymentMethod() {
        await this.checkMoneyOrder.check();

        await expect(this.paymentMethodContinueButton).toBeEnabled();

        await this.paymentMethodContinueButton.click();

        await this.paymentInfoContinueButton.waitFor({
            state: 'visible',
            timeout: 15000
        });

        await expect(this.paymentInfoContinueButton).toBeEnabled();
    }

    // Payment information
    async continueFromPaymentInfo() {
        await this.paymentInfoContinueButton.waitFor({
            state: 'visible',
            timeout: 15000
        });

        await expect(this.paymentInfoContinueButton).toBeEnabled();

        await this.paymentInfoContinueButton.click();

        await this.page.waitForURL(/#opc-confirm_order/);

        await expect(this.confirmOrderSection).toBeVisible();
    }

    // Confirm order
    async confirmOrder() {
        await expect(this.confirmOrderButton).toBeEnabled();

        await Promise.all([
            this.page.waitForURL(/\/checkout\/completed(?:\?.*)?$/, {
                timeout: 30000
            }),
            this.confirmOrderButton.click()
        ]);
    }
}
