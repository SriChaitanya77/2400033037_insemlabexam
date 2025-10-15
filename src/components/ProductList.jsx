import React from "react";
import ProductCard from "./ProductCard";

export default function ProductList({ addToCart }) {
  const products = [
    {
      name: "Naruto Hoodie",
      price: 799,
      description: "Soft cotton hoodie with Naruto's iconic print. Perfect for anime lovers!",
      image: "https://images.unsplash.com/photo-1602810318383-e386cc2a3c02?q=80&w=800&auto=format&fit=crop",
    },
    {
      name: "Death Note Notebook",
      price: 499,
      description: "Premium notebook with sleek design for your creative or dark ideas.",
      image: "https://images.unsplash.com/photo-1616627982360-ffb14b748a03?q=80&w=800&auto=format&fit=crop",
    },
    {
      name: "Gaming Headphones",
      price: 1499,
      description: "Noise-cancelling over-ear headphones with deep bass and LED lighting.",
      image: "https://images.unsplash.com/photo-1580894894513-19584b66b9aa?q=80&w=800&auto=format&fit=crop",
    },
    {
      name: "Attack on Titan T-Shirt",
      price: 599,
      description: "Unisex cotton T-shirt featuring Eren Yeager’s Titan form artwork.",
      image: "https://images.unsplash.com/photo-1618354691373-d851c5dcca95?q=80&w=800&auto=format&fit=crop",
    },
    {
      name: "Campus Backpack",
      price: 1199,
      description: "Spacious waterproof backpack with anime badges and laptop compartment.",
      image: "https://images.unsplash.com/photo-1585386959984-a4155222f1c7?q=80&w=800&auto=format&fit=crop",
    },
    {
      name: "Stylish Sneakers",
      price: 1799,
      description: "Lightweight, comfortable sneakers perfect for students and everyday wear.",
      image: "https://images.unsplash.com/photo-1606813902763-ff98dc7f9b73?q=80&w=800&auto=format&fit=crop",
    },
    {
      name: "Wireless Mouse",
      price: 899,
      description: "Ergonomic wireless mouse with RGB lighting and fast Bluetooth response.",
      image: "https://images.unsplash.com/photo-1593642634315-48f5414c3ad9?q=80&w=800&auto=format&fit=crop",
    },
    {
      name: "Desk Lamp",
      price: 699,
      description: "Minimal LED desk lamp with touch controls and adjustable brightness.",
      image: "https://images.unsplash.com/photo-1567016571572-385efa17fe05?q=80&w=800&auto=format&fit=crop",
    },
  ];

  return (
    <div className="product-grid">
      {products.map((p, i) => (
        <ProductCard key={i} product={p} addToCart={addToCart} />
      ))}
    </div>
  );
}
