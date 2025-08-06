const products = [
  { id: 1, name: "Wireless Headphones", price: 1999, img: "images/products/Wireless_Headphone.jpg", category: "Electronics" },
  { id: 2, name: "Casual Shirt", price: 2499, img: "images/products/Shirt.jpg", category: "Shirts" },
  { id: 3, name: "Denim Jeans", price: 2899, img: "images/products/Denim_Jeans.jpg", category: "Pants" },
  { id: 4, name: "Lipstick", price: 999, img: "images/products/lipstick.jpg", category: "Beauty" },
  { id: 5, name: "Smart Watch", price: 2299, img: "images/products/Smart_Watch.jpg", category: "Gadgets" },
  { id: 6, name: "Smart Phone", price: 129999, img: "images/products/Smart_Phone.jpg", category: "Gadgets" },
  { id: 7, name: "Laptop", price: 179999, img: "images/products/laptop.jpg", category: "Gadgets" },
  { id: 8, name: "Refrigerator", price: 22950, img: "images/products/Refrigerator.jpg", category: "Appliances" },
  { id: 9, name: "Saree", price: 6000, img: "images/products/Saree.jpg", category: "Clothing" },
  { id: 10, name: "Washing Machine", price: 32000, img: "images/products/Washing_Machine.jpg", category: "Appliances" },
  { id: 11, name: "Sport Shoes", price: 1999, img: "images/products/Sport_Shoes.jpg", category: "Footwear" },
  { id: 12, name: "Formal Shoes", price: 2199, img: "images/products/Formal_Shoes.jpg", category: "Footwear" },
  { id: 13, name: "Cooking Set", price: 13000, img: "images/products/Cooking_Set.jpg", category: "Home Essentials" },
  { id: 14, name: "Formal Shirt", price: 1400, img: "images/products/Formal_Shirts.jpg", category: "Shirts" },
  { id: 15, name: "Gaming Laptop", price: 199999, img: "images/products/Gaming_Laptop.jpg", category: "Gadgets" },
];

function renderProducts() {
  const container = document.getElementById("product-list");
  if (!container) return;
  container.innerHTML = products.map(p => `
    <div class="product-card">
      <img src="${p.img}" alt="${p.name}" onclick="viewProduct(${p.id})">
      <h3>${p.name}</h3>
      <p>₹${p.price}</p>
      <button onclick="addToCart(${p.id})">Add to Cart</button>
      <button onclick="addToWishlist(${p.id})">❤️</button>
    </div>
  `).join("");
}

function viewProduct(id) {
  localStorage.setItem("currentProduct", id);
  window.location.href = "product-detail.html";
}

function renderProductDetail() {
  const id = parseInt(localStorage.getItem("currentProduct"));
  const product = products.find(p => p.id === id);
  const container = document.getElementById("product-detail-container");
  if (container && product) {
    container.innerHTML = `
      <div class="product-detail">
        <img src="${product.img}" alt="${product.name}">
        <h2>${product.name}</h2>
        <p>₹${product.price}</p>
        <button onclick="addToCart(${product.id})">Add to Cart</button>
        <button onclick="addToWishlist(${product.id})">❤️ Add to Wishlist</button>
      </div>
    `;
  }
}

function addToCart(id) {
  let cart = JSON.parse(localStorage.getItem("cart")) || [];
  const product = products.find(p => p.id === id);
  const exists = cart.find(item => item.id === id);
  if (exists) exists.qty += 1;
  else cart.push({ ...product, qty: 1 });
  localStorage.setItem("cart", JSON.stringify(cart));
  updateCartCount();

  const popup = document.createElement("div");
  popup.className = "cart-popup";
  popup.textContent = `${product.name} added to cart ✅`;
  document.body.appendChild(popup);
  setTimeout(() => popup.remove(), 2000);
}

function addToWishlist(id) {
  let wishlist = JSON.parse(localStorage.getItem("wishlist")) || [];
  const product = products.find(p => p.id === id);
  if (!wishlist.some(item => item.id === id)) wishlist.push(product);
  localStorage.setItem("wishlist", JSON.stringify(wishlist));
  alert("Added to wishlist!");
}

document.addEventListener("DOMContentLoaded", () => {
  renderProducts();
  renderProductDetail();
});
