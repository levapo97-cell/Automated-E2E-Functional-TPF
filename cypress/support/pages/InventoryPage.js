class InventoryPage {
  get inventoryList() { return cy.get('.inventory_list'); }
  get cartIcon()      { return cy.get('.shopping_cart_link'); }
  get cartBadge()     { return cy.get('.shopping_cart_badge'); }
  get pageTitle()     { return cy.get('.title'); }

  addProductByName(productName) {
    cy.contains('.inventory_item_name', productName)
      .parents('.inventory_item')
      .find('button[class*="btn_inventory"]')
      .click();
  }

  verifyPageLoaded() {
    this.pageTitle.should('have.text', 'Products');
    this.inventoryList.should('be.visible');
  }

  verifyCartBadge(count) {
    this.cartBadge.should('have.text', String(count));
  }

  goToCart() { this.cartIcon.click(); }
}

module.exports = new InventoryPage();