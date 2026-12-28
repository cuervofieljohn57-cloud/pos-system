class SalesTracker {
  constructor() {
    this.sales = [];
  }

  add(sale) {
    this.sales.push(sale);
  }

  nextNumber() {
    return this.sales.length + 1;
  }

  showSummary() {
    let items = 0,
      discounts = 0,
      total = 0;
    for (let sale of this.sales) {
      for (let item of sale.items) items += item.quantity;
      discounts += sale.discount;
      total += sale.net;
    }
    alert(
      "Receipts: " +
        this.sales.length +
        "\nItems sold: " +
        items +
        "\nTotal discounts: " +
        discounts.toFixed(2) +
        "\nCash collected: " +
        total.toFixed(2),
    );
  }

  exportCSV() {
    let csv = "Receipt,Cashier,Subtotal,Discount,Net\n";
    for (let s of this.sales) {
      csv +=
        s.number +
        "," +
        s.cashier +
        "," +
        s.subtotal.toFixed(2) +
        "," +
        s.discount.toFixed(2) +
        "," +
        s.net.toFixed(2) +
        "\n";
    }
    let link = document.createElement("a");
    link.href = "data:text/csv;charset=utf-8," + encodeURIComponent(csv);
    link.download = "sales.csv";
    link.click();
  }
}
