import { Routes, Route, Link } from "react-router-dom";
import Products from "./components/products";
import Product from "./components/product";
import { useState, useEffect } from "react";
import Cart from "./components/Cart";
import BuyNow from "./components/BuyNow";
import Login from "./components/Login";
import ProtectedRoute from "./pages/ProtectedRoute";

function App() {
  const [cart, setCart] = useState(() => {
    const savedCart = localStorage.getItem("cart");
    return savedCart ? JSON.parse(savedCart) : [];
  });

  useEffect(() => {
    localStorage.setItem("cart", JSON.stringify(cart));
  }, [cart]);

  return (
    <div>
      <header>
        <h1>MERN Ecommerce Project</h1>

        <Link to="/cart">Cart ({cart.length})</Link>
        <Link to="/">Home</Link>

{localStorage.getItem("user") ? (
  <>
    <span style={{ marginLeft: "10px" }}>
      Welcome, {localStorage.getItem("user")}
    </span>

    <button 
      onClick={() => {
        localStorage.removeItem("user"); 
        window.location.href = "/Login";   // redirect
      }}
      style={{ marginLeft: "10px" }}
    >
      Logout
    </button>
  </>
) : (
  <Link to="/Login">Login</Link>
)}
      </header>

      <Routes>
        <Route 
          path="/" 
          element={<Products cart={cart} setCart={setCart} />} 
        />

        <Route 
          path="/product/:id" 
          element={<Product cart={cart} setCart={setCart} />} 
        />

        <Route 
          path="/cart" 
          element={<Cart cart={cart} setCart={setCart} />} 
        />

        {/* Protected BuyNow Route */}
        <Route
          path="/BuyNow/:id"
          element={
            <ProtectedRoute>
              <BuyNow cart={cart} setCart={setCart} />
            </ProtectedRoute>
          }
        />

        <Route 
          path="/Login" 
          element={<Login />} 
        />
      </Routes>
    </div>
  );
}

export default App;
