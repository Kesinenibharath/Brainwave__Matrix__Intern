document.addEventListener("DOMContentLoaded", () => {
  const navbar = `
    <nav class="navbar">
      <div class="logo" onclick="window.location.href='home.html'">
        <img src="images/logo.png" alt="Logo" />
      </div>

      <div class="nav-center">
        <a href="home.html">🏠 Home</a>
        <a href="wishlist.html">❤️ Wishlist</a>
        <a href="cart.html">🛒 Cart (<span id="cart-count">0</span>)</a>
        <a href="profile.html">👤 Profile</a>
      </div>

      <div class="nav-right">
        <input type="text" id="search" placeholder="Search products..." onkeyup="searchProducts(this.value)" />
        <span id="username"></span>
        <button id="logout-btn">Logout</button>
        <button id="login-btn" onclick="window.location.href='index.html'">Login</button>
        <button id="dark-toggle">🌙</button>
      </div>
    </nav>
  `;

  document.getElementById("navbar").innerHTML = navbar;

  const session = JSON.parse(localStorage.getItem("session"));

  if (session) {
    document.getElementById("username").textContent = `Hi, ${session.name}`;
    document.getElementById("logout-btn").style.display = "inline-block";
    document.getElementById("login-btn").style.display = "none";
  } else {
    document.getElementById("logout-btn").style.display = "none";
    document.getElementById("login-btn").style.display = "inline-block";
  }

  document.getElementById("logout-btn").addEventListener("click", () => {
    localStorage.removeItem("session");
    window.location.href = "index.html";
  });

  updateCartCount();

  document.getElementById("dark-toggle").addEventListener("click", () => {
    document.body.classList.toggle("dark-mode");
  });
});

function updateCartCount() {
  const cart = JSON.parse(localStorage.getItem("cart")) || [];
  document.getElementById("cart-count").textContent = cart.reduce((sum, i) => sum + i.qty, 0);
}

function searchProducts(value) {
  // Add your search functionality here
  console.log("Searching:", value);
}
