class CheckoutPage {
  get firstNameInput()  { return cy.get('[data-test="firstName"]'); }
  get lastNameInput()   { return cy.get('[data-test="lastName"]'); }
  get postalCodeInput() { return cy.get('[data-test="postalCode"]'); }
  get continueButton()  { return cy.get('[data-test="continue"]'); }
  get finishButton()    { return cy.get('[data-test="finish"]'); }
  get summaryItems()    { return cy.get('.cart_item'); }
  get confirmationHeader() { return cy.get('.complete-header'); }

  verifyStepOneLoaded() {
    cy.url().should('include', '/checkout-step-one.html');
  }

  verifyStepTwoLoaded() {
    cy.url().should('include', '/checkout-step-two.html');
  }

  fillCheckoutForm(firstName, lastName, postalCode) {
    this.firstNameInput.clear().type(firstName);
    this.lastNameInput.clear().type(lastName);
    this.postalCodeInput.clear().type(postalCode);
  }

  continue() { this.continueButton.click(); }
  finish()   { this.finishButton.click(); }

  verifyOrderConfirmation() {
    cy.url().should('include', '/checkout-complete.html');
    this.confirmationHeader
      .should('be.visible')
      .and('have.text', 'Thank you for your order!');
  }
}

module.exports = new CheckoutPage();