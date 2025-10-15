import React from "react";

export default function Navbar({ cartCount }) {
  return (
    <nav className="navbar">
      <div className="navbar-logo">🎓 CampusCart</div>
      <div className="nav-links">
        <a href="#">Home</a>
        <a href="#">Products</a>
        <a href="#">Profile</a>
        <a href="#">Help</a>
      </div>
      <div className="cart-icon">🛒 {cartCount}</div>
    </nav>
  );
}
