import React from "react";

export default function Cart({ cart }) {
  const total = cart.reduce((sum, item) => sum + item.price, 0);

  if (cart.length === 0) return <p style={{ marginTop: 30 }}>🛒 Your cart is empty.</p>;

  return (
    <div className="cart">
      <h2>Your Cart</h2>
      {cart.map((item, index) => (
        <div key={index}>
          {item.name} — ₹{item.price}
        </div>
      ))}
      <h3 style={{ marginTop: 10 }}>Total: ₹{total}</h3>
      <button className="btn" style={{ marginTop: 10 }}>
        Proceed to Checkout
      </button>
    </div>
  );
}
