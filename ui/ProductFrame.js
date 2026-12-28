class ProductFrame {
  constructor(products) {
    this.products = products;
    this.load();
  }

  load() {
    let saved = localStorage.getItem("products");
    if (!saved) return;

    this.products.length = 0;
    for (let p of JSON.parse(saved)) {
      this.products.push(new Product(p.id, p.name, p.price));
    }
  }

  save() {
    localStorage.setItem("products", JSON.stringify(this.products));
  }

  show() {
    let rows = "";
    for (let p of this.products) {
      rows += `
        <div class="row">
          <input id="name${p.id}" value="${p.name}">
          <input type="number" min="1" class="qty" id="price${p.id}" value="${p.price}">
          <button onclick="productFrame.update(${p.id})">Save</button>
          <button onclick="productFrame.remove(${p.id})">Delete</button>
        </div>`;
    }

    document.getElementById("app").innerHTML = `
      <header>
        <h2>Manage products</h2>
        <button onclick="checkoutFrame.show()">Back to checkout</button>
      </header>
      <main>
        <div class="panel">
          ${rows}
          <h3>Add new product</h3>
          <div class="row">
            <input id="newName" placeholder="Product name">
            <input type="number" min="1" class="qty" id="newPrice" placeholder="Price">
            <button class="main" onclick="productFrame.add()">Add</button>
          </div>
        </div>
      </main>`;
  }

  read(nameId, priceId) {
    let name = document
      .getElementById(nameId)
      .value.replace(/[<>"]/g, "")
      .trim();
    let price = Number(document.getElementById(priceId).value);

    if (name === "" || !(price > 0)) {
      alert("Please enter a product name and a valid price.");
      return null;
    }
    return { name, price };
  }

  add() {
    let data = this.read("newName", "newPrice");
    if (!data) return;

    let id = 1;
    for (let p of this.products) id = Math.max(id, p.id + 1);

    this.products.push(new Product(id, data.name, data.price));
    this.save();
    this.show();
  }

  update(id) {
    let data = this.read("name" + id, "price" + id);
    if (!data) return;

    let index = this.products.findIndex((p) => p.id === id);
    this.products[index] = new Product(id, data.name, data.price);
    this.save();
    alert("Product saved.");
  }

  remove(id) {
    if (!confirm("Delete this product?")) return;

    let index = this.products.findIndex((p) => p.id === id);
    this.products.splice(index, 1);
    this.save();
    this.show();
  }
}
