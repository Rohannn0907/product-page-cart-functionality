import React from "react";

function Navbar() {
  return (
    <nav className="navbar">
      <div className="navbar-container">
        <a href="#top" className="navbar-logo">
          🛍️ ShopLite
        </a>
        <div className="navbar-links">
          <a href="#description" className="nav-link">Product Description</a>
          <a href="#products" className="nav-link">All Products</a>
        </div>
      </div>
    </nav>
  );
}

export default Navbar;
