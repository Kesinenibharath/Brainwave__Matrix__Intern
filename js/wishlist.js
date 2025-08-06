document.addEventListener("DOMContentLoaded", () => {
  const container = document.getElementById("wishlist-items");
  let wishlist = JSON.parse(localStorage.getItem("wishlist")) || [];

  if (wishlist.length === 0) {
    container.innerHTML = "<p>No items in wishlist.</p>";
    return;
  }

  container.innerHTML = wishlist.map((item, idx) => `
    <div class="product-card">
      <img src="${item.img}" alt="${item.name}">
      <h3>${item.name}</h3>
      <p>₹${item.price}</p>
      <button onclick="moveToCart(${idx})">Add to Cart</button>
      <button onclick="removeFromWishlist(${idx})">Remove</button>
    </div>
  `).join("");

  window.moveToCart = (index) => {
    const item = wishlist[index];
    let cart = JSON.parse(localStorage.getItem("cart")) || [];
    const exists = cart.find(c => c.id === item.id);
    if (exists) exists.qty += 1;
    else cart.push({ ...item, qty: 1 });
    localStorage.setItem("cart", JSON.stringify(cart));
    removeFromWishlist(index);
  };

  window.removeFromWishlist = (index) => {
    wishlist.splice(index, 1);
    localStorage.setItem("wishlist", JSON.stringify(wishlist));
    location.reload();
  };
});
