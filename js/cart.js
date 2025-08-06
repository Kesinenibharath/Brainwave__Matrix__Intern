document.addEventListener("DOMContentLoaded", () => {
  const container = document.getElementById("cart-items");
  let cart = JSON.parse(localStorage.getItem("cart")) || [];

  function renderCart() {
    if (cart.length === 0) {
      container.innerHTML = "<p>Your cart is empty.</p>";
      document.getElementById("total-price").textContent = 0;
      return;
    }
    container.innerHTML = cart.map((item, idx) => `
      <div class="cart-item">
        <img src="${item.img}" alt="${item.name}">
        <div>
          <h4>${item.name}</h4>
          <p>₹${item.price}</p>
          <input type="number" min="1" value="${item.qty}" onchange="updateQty(${idx}, this.value)">
          <button onclick="removeItem(${idx})">Remove</button>
        </div>
      </div>
    `).join("");
    updateTotal();
  }

  window.updateQty = (index, qty) => {
    cart[index].qty = parseInt(qty);
    localStorage.setItem("cart", JSON.stringify(cart));
    renderCart();
    updateCartCount();
  };

  window.removeItem = (index) => {
    cart.splice(index, 1);
    localStorage.setItem("cart", JSON.stringify(cart));
    renderCart();
    updateCartCount();
  };

  function updateTotal() {
    let total = cart.reduce((sum, i) => sum + i.price * i.qty, 0);
    const coupon = document.getElementById("coupon").value;
    if (coupon === "SAVE10") total *= 0.9;
    document.getElementById("total-price").textContent = total.toFixed(2);
  }

  document.getElementById("coupon").addEventListener("input", updateTotal);

  document.getElementById("checkout-btn").addEventListener("click", () => {
    window.location.href = "checkout.html";
  });

  renderCart();
});
