import React, { useEffect, useState } from "react";
import { Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Home from "./pages/Home";
import Store from "./pages/Store";
import CartPage from "./pages/CartPage";



function App() {
  const [cart, setCart] = useState(() => {
    // try restore from localStorage
    try {
      const saved = localStorage.getItem("cart_v1");
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  useEffect(() => {
    localStorage.setItem("cart_v1", JSON.stringify(cart));
  }, [cart]);

  
  const addToCart = (product) => {
    setCart((prev) => {
      const found = prev.find((p) => p.id === product.id);
      if (found) {
        
        return prev;
      } else {
        return [
          ...prev,
          { ...product, quantity: 1 }, // initial quantity 1
        ];
      }
    });
  };

  
  const removeFromCart = (productId) => {
    setCart((prev) => prev.filter((p) => p.id !== productId));
  };

  
  const increaseQty = (productId) => {
    setCart((prev) =>
      prev.map((p) => (p.id === productId ? { ...p, quantity: p.quantity + 1 } : p))
    );
  };

  
  const decreaseQty = (productId) => {
    setCart((prev) =>
      prev
        .map((p) => (p.id === productId ? { ...p, quantity: p.quantity - 1 } : p))
        .filter((p) => p.quantity > 0)
    );
  };

  
  const isInCart = (productId) => cart.some((p) => p.id === productId);

  return (
    <div>
      <Navbar cartCount={cart.reduce((s, p) => s + p.quantity, 0)} />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route
          path="/store"
          element={
            <Store
              addToCart={addToCart}
              removeFromCart={removeFromCart}
              isInCart={isInCart}
            />
          }
        />
        <Route
          path="/cart"
          element={
            <CartPage
              cartItems={cart}
              increaseQty={increaseQty}
              decreaseQty={decreaseQty}
              removeFromCart={removeFromCart}
            />
          }
        />
        {/* fallback to home */}
        <Route path="*" element={<Home />} />
      </Routes>
    </div>
  );
}

export default App;
