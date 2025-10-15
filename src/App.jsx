// App.jsx
import React, { useState } from "react";
import "./index.css";
import "./app.css";
import Navbar from "./components/Navbar";
import ProductList from "./components/ProductList";
import Cart from "./components/Cart";
import Footer from "./components/Footer";

export default function App() {
  const [cart, setCart] = useState([]);

  const addToCart = (product) => {
    setCart((prev) => [...prev, product]);
  };

  return (
    <>
      <Navbar cartCount={cart.length} />
      <div className="container">
        <h1>🧢 Student Hoodies & Accessories</h1>
        <p>Stylish, comfy, and affordable gear for every student!</p>
        <ProductList addToCart={addToCart} />
        <Cart cart={cart} />
      </div>
      <Footer />
    </>
  );
}
