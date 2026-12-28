class CheckoutFrame {
  constructor(products, tracker) {
    this.products = products;
    this.tracker = tracker;
    this.cashier = null;
  }

  show(cashier = this.cashier) {
    this.cashier = cashier;

    let rows = "";
    for (let p of this.products) {
      rows += `
        <div class="row">
          <input type="checkbox" id="chk${p.id}" onchange="checkoutFrame.toggleItem(${p.id})">
          <span class="name">${p.name}</span>
          <span>₱${p.price.toFixed(2)}</span>
          <input type="number" min="1" step="1" class="qty" id="qty${p.id}" placeholder="Qty" oninput="checkoutFrame.typeQty(${p.id})">
        </div>`;
    }

    document.getElementById("app").innerHTML = `
      <header>
        <h2>Cashier: ${cashier.name} (${cashier.id})</h2>
                <button onclick="productFrame.show()">Manage products</button>
        <button onclick="tracker.showSummary()">Shift summary</button>
        <button onclick="tracker.exportCSV()">Export CSV</button>
                <button class="logout" onclick="loginFrame.show()">Logout</button>
      </header>
      <main>
        <div class="panel"><h3>Products</h3>${rows}</div>
        <div class="panel">
          <label>Discount</label>
          <select id="discount" onchange="checkoutFrame.clearTotals()">
            <option value="0">None</option>
            <option value="0.20">Senior / PWD (20%)</option>
            <option value="0.10">Student (10%)</option>
          </select>
          <div class="row"><span>Subtotal</span><b id="lblSubtotal">0.00</b></div>
          <div class="row"><span>Discount</span><b id="lblDiscount">0.00</b></div>
          <div class="row net"><span>Net total</span><b id="lblNet">0.00</b></div>
                   <input id="txtCash" placeholder="Cash received" oninput="checkoutFrame.clearTotals()">
          <div class="row"><span>Change</span><b id="lblChange">0.00</b></div>
          <button onclick="checkoutFrame.computeTotal()">Compute total</button>
          <button class="main" onclick="checkoutFrame.completeSale()">Complete sale</button>
          <button onclick="checkoutFrame.show()">Clear / New customer</button>
        </div>
      </main>
      <dialog id="receipt">
        <h3>Transaction complete</h3>
        <pre id="receiptText"></pre>
        <button class="main" onclick="checkoutFrame.show()">New customer</button>
      </dialog>`;
  }

  setText(id, value) {
    document.getElementById(id).textContent = value;
  }

  toggleItem(id) {
    let checked = document.getElementById("chk" + id).checked;
    let qty = document.getElementById("qty" + id);
    qty.disabled = !checked;
    if (!checked) qty.value = "";
    this.clearTotals();
  }

  typeQty(id) {
    let value = Number(document.getElementById("qty" + id).value);
    if (value > 0) document.getElementById("chk" + id).checked = true;
    this.clearTotals();
  }

  clearTotals() {
    let subtotal = 0;
    for (let p of this.products) {
      if (!document.getElementById("chk" + p.id).checked) continue;
      let qty = Number(document.getElementById("qty" + p.id).value);
      if (Number.isInteger(qty) && qty > 0) subtotal += p.price * qty;
    }

    let discount = subtotal * Number(document.getElementById("discount").value);
    let net = Math.round((subtotal - discount) * 100) / 100;
    let cash = Number(document.getElementById("txtCash").value);
    let change = subtotal > 0 && cash >= net ? cash - net : 0;

    this.setText("lblSubtotal", subtotal.toFixed(2));
    this.setText("lblDiscount", discount.toFixed(2));
    this.setText("lblNet", net.toFixed(2));
    this.setText("lblChange", change.toFixed(2));
  }

  computeTotal() {
    let items = [];

    try {
      for (let p of this.products) {
        if (!document.getElementById("chk" + p.id).checked) continue;

        let qty = Number(document.getElementById("qty" + p.id).value.trim());
        if (!Number.isInteger(qty) || qty <= 0) {
          throw new Error("Invalid quantity for " + p.name);
        }
        items.push(new SaleItem(p, qty));
      }
      if (items.length === 0) throw new Error("No items selected.");
    } catch (error) {
      alert(error.message);
      return null;
    }

    let subtotal = 0;
    for (let item of items) subtotal += item.lineTotal();

    let discount = subtotal * Number(document.getElementById("discount").value);
    let net = Math.round((subtotal - discount) * 100) / 100;

    this.setText("lblSubtotal", subtotal.toFixed(2));
    this.setText("lblDiscount", discount.toFixed(2));
    this.setText("lblNet", net.toFixed(2));

    return { items, subtotal, discount, net };
  }

  completeSale() {
    let sale = this.computeTotal();
    if (sale === null) return;

    let cash;
    try {
      let text = document.getElementById("txtCash").value.trim();
      cash = Number(text);
      if (text === "" || !Number.isFinite(cash) || cash < 0) {
        throw new Error("Please enter a valid cash amount.");
      }
      if (cash < sale.net) {
        throw new Error(
          "Insufficient cash. You still need ₱" + (sale.net - cash).toFixed(2),
        );
      }
    } catch (error) {
      alert(error.message);
      return;
    }

    sale.cash = cash;
    sale.change = cash - sale.net;
    sale.number = this.tracker.nextNumber();
    sale.cashier = this.cashier.name;
    sale.date = new Date().toLocaleString("en-PH");
    this.tracker.add(sale);

    this.setText("lblChange", sale.change.toFixed(2));
    this.setText("receiptText", ReceiptBuilder.build(sale));

    let receipt = document.getElementById("receipt");
    receipt.oncancel = (e) => e.preventDefault();
    receipt.showModal();
  }
}
