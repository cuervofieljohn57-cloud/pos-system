class ReceiptBuilder {
  static build(sale) {
    let text = "Receipt #" + sale.number + "\n";
    text += "Date: " + sale.date + "\n";
    text += "Cashier: " + sale.cashier + "\n";
    text += "------------------------\n";
    for (let item of sale.items) {
      text +=
        item.quantity +
        " x " +
        item.product.name +
        "  " +
        item.lineTotal().toFixed(2) +
        "\n";
    }
    text += "------------------------\n";
    text += "Subtotal:  " + sale.subtotal.toFixed(2) + "\n";
    text += "Discount: -" + sale.discount.toFixed(2) + "\n";
    text += "Net total: " + sale.net.toFixed(2) + "\n";
    text += "Cash:      " + sale.cash.toFixed(2) + "\n";
    text += "Change:    " + sale.change.toFixed(2);
    return text;
  }
}
