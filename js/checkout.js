document.addEventListener("DOMContentLoaded", () => {
  const form = document.getElementById("checkout-form");
  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const cart = JSON.parse(localStorage.getItem("cart")) || [];
    if (cart.length === 0) return alert("Cart is empty!");

    const orders = JSON.parse(localStorage.getItem("orders")) || [];
    const order = {
      id: Date.now(),
      products: cart,
      total: cart.reduce((sum, i) => sum + i.price * i.qty, 0),
      date: new Date().toLocaleString(),
      status: "Confirmed"
    };
    orders.push(order);
    localStorage.setItem("orders", JSON.stringify(orders));
    localStorage.removeItem("cart");
    alert("Order placed successfully!");
    window.location.href = "profile.html";
  });
});
