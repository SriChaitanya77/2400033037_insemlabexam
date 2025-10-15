import React from "react";

export default function ProductCard({ product, addToCart }) {
  return (
    <div className="product-card">
      <img src={product.image} alt={product.name} className="product-img" />
      <div className="product-info">
        <div className="product-name">{product.name}</div>
        <div className="product-price">₹{product.price}</div>
        <p style={{ fontSize: "0.9rem", color: "#475569" }}>
          {product.description}
        </p>
        <button className="btn" onClick={() => addToCart(product)}>
          Add to Cart
        </button>
      </div>
    </div>
  );
}
