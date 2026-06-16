const LoginPage     = require('../support/pages/LoginPage');
const InventoryPage = require('../support/pages/InventoryPage');
const CartPage      = require('../support/pages/CartPage');
const CheckoutPage  = require('../support/pages/CheckoutPage');

describe('SauceDemo - Flujo Completo de Compra E2E', () => {

  let testData;

  before(() => {
    cy.fixture('testData').then((data) => { testData = data; });
  });

  beforeEach(() => {
    cy.clearCookies();
    cy.clearLocalStorage();
  });

  it('Debe completar el flujo de compra exitosamente', () => {
    LoginPage.visit();
    LoginPage.login(testData.credentials.username, testData.credentials.password);
    LoginPage.verifyLoginSuccess();
    cy.screenshot('01-login-exitoso');

    InventoryPage.verifyPageLoaded();
    InventoryPage.addProductByName(testData.products[0]);
    InventoryPage.addProductByName(testData.products[1]);
    InventoryPage.verifyCartBadge(2);
    cy.screenshot('02-productos-agregados');

    InventoryPage.goToCart();
    CartPage.verifyPageLoaded();
    CartPage.verifyCartItemCount(2);
    CartPage.verifyProductInCart(testData.products[0]);
    CartPage.verifyProductInCart(testData.products[1]);
    cy.screenshot('03-carrito-con-productos');

    CartPage.proceedToCheckout();
    CheckoutPage.verifyStepOneLoaded();
    CheckoutPage.fillCheckoutForm(
      testData.checkout.firstName,
      testData.checkout.lastName,
      testData.checkout.postalCode
    );
    cy.screenshot('04-formulario-completado');
    CheckoutPage.continue();

    CheckoutPage.verifyStepTwoLoaded();
    CheckoutPage.summaryItems.should('have.length', 2);
    cy.screenshot('05-resumen-compra');
    CheckoutPage.finish();

    CheckoutPage.verifyOrderConfirmation();
    cy.screenshot('06-compra-confirmada');
  });

  it('No debe permitir login con credenciales incorrectas', () => {
    LoginPage.visit();
    LoginPage.login('usuario_invalido', 'password_invalido');
    LoginPage.errorMessage.should('be.visible');
    cy.screenshot('validacion-login-invalido');
  });

  it('No debe permitir checkout con formulario vacío', () => {
    cy.login(testData.credentials.username, testData.credentials.password);
    cy.addToCart(testData.products[0]);
    cy.get('.shopping_cart_link').click();
    cy.get('[data-test="checkout"]').click();
    CheckoutPage.verifyStepOneLoaded();
    CheckoutPage.continue();
    cy.get('[data-test="error"]').should('be.visible');
    cy.screenshot('validacion-formulario-vacio');
  });
});