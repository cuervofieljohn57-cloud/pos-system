class LoginFrame {
  constructor(cashiers) {
    this.cashiers = cashiers;
    this.attempts = 0;
  }

  show() {
    document.getElementById("app").innerHTML = `
      <div class="login-page">
        <form class="box" id="loginForm">
          <h1>School Supplies POS</h1>
          <p>Cashier login</p>
          <label for="txtId">Cashier ID</label>
          <input type="text" id="txtId">
          <label for="txtPin">PIN</label>
          <input type="password" id="txtPin">
          <label class="check"><input type="checkbox" id="chkShow" onclick="loginFrame.togglePin()"> Show PIN</label>
          <button type="submit" id="btnLogin" class="main">Log in</button>
        </form>
      </div>`;

    document.getElementById("btnLogin").disabled = this.attempts >= 3;

    document.getElementById("loginForm").onsubmit = (event) => {
      event.preventDefault();
      this.login();
    };
  }

  togglePin() {
    let show = document.getElementById("chkShow").checked;
    document.getElementById("txtPin").type = show ? "text" : "password";
  }

  login() {
    let id = document.getElementById("txtId").value.trim();
    let pin = document.getElementById("txtPin").value;

    for (let cashier of this.cashiers) {
      if (cashier.id === id && cashier.pin === pin) {
        this.attempts = 0;
        checkoutFrame.show(cashier);
        return;
      }
    }

    this.attempts++;

    if (this.attempts >= 3) {
      document.getElementById("btnLogin").disabled = true;
      alert("Login locked after 3 failed attempts.");
    } else {
      alert("Wrong ID or PIN. Attempts left: " + (3 - this.attempts));
    }
  }
}
