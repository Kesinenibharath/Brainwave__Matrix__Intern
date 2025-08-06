document.addEventListener("DOMContentLoaded", () => {
  const user = JSON.parse(localStorage.getItem("session"));
  document.getElementById("user-info").innerHTML = `
    <p>Name: ${user.name}</p>
    <p>Email: ${user.email}</p>
  `;

  const orders = JSON.parse(localStorage.getItem("orders")) || [];
  const container = document.getElementById("order-history");

  if (orders.length === 0) {
    container.innerHTML = "<p>No orders found.</p>";
    return;
  }

  container.innerHTML = orders.map((o, idx) => `
    <div class="order-card">
      <p><b>Order ID:</b> ${o.id}</p>
      <p><b>Date:</b> ${o.date}</p>
      <p><b>Status:</b> ${o.status}</p>
      <p><b>Total:</b> ₹${o.total}</p>
      <button onclick="cancelOrder(${idx})">Cancel</button>
      <button onclick="reorder(${idx})">Reorder</button>
    </div>
  `).join("");

  window.cancelOrder = (index) => {
    orders[index].status = "Canceled";
    localStorage.setItem("orders", JSON.stringify(orders));
    location.reload();
  };

  window.reorder = (index) => {
    localStorage.setItem("cart", JSON.stringify(orders[index].products));
    alert("Items added to cart.");
    window.location.href = "cart.html";
  };
});
