class CartPage {
  get cartItems()      { return cy.get('.cart_item'); }
  get checkoutButton() { return cy.get('[data-test="checkout"]'); }
  get pageTitle()      { return cy.get('.title'); }

  verifyPageLoaded() {
    cy.url().should('include', '/cart.html');
    this.pageTitle.should('have.text', 'Your Cart');
  }

  verifyProductInCart(productName) {
    cy.contains('.cart_item .inventory_item_name', productName)
      .should('be.visible');
  }

  verifyCartItemCount(count) {
    this.cartItems.should('have.length', count);
  }

  proceedToCheckout() { this.checkoutButton.click(); }
}

module.exports = new CartPage();