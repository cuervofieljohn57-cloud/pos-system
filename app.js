// Mga cashier (pwede usbon)
const cashiers = [
  new Cashier("ID-101", "1234", "Fiel John Cuervo"),
  new Cashier("ID-102", "5678", "Maria Santos"),
];

// Mga produkto (ilisi ang ngalan ug presyo)
const products = [
  new Product(1, "Notebook", 25),
  new Product(2, "Ballpen", 10),
  new Product(3, "Pencil", 8),
  new Product(4, "Ruler", 15),
  new Product(5, "Pad paper", 35),
];

const tracker = new SalesTracker();
const checkoutFrame = new CheckoutFrame(products, tracker);
const loginFrame = new LoginFrame(cashiers);
const productFrame = new ProductFrame(products);

loginFrame.show();
