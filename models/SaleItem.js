// Produkto ug pila kabuok ang gipalit
class SaleItem {
  constructor(product, quantity) {
    this.product = product;
    this.quantity = quantity;
  }

  lineTotal() {
    return this.product.price * this.quantity;
  }
}
