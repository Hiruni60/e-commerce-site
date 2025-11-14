import React from 'react';
import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import { CartProvider } from './context/CartContext';
import Home from './pages/Home';
import Cart from './pages/Cart';
import Checkout from './pages/Checkout';
import './App.css';
import Login from "./pages/Login";
import AdminDashboard from "./pages/AdminDashboard";
import AdminForm from "./pages/AdminForm";

const PrivateRoute = ({ children }) => {
  const token = localStorage.getItem("admin_token");
  return token ? children : <Navigate to="/login" replace />;
};

function App() {
  return (
    <CartProvider>
      <Router>
        <nav className="bg-white shadow p-4 flex justify-between">
          <Link to="/" className="text-xl font-bold text-blue-600">
            ☕ Coffee Shop
          </Link>
          <div className="space-x-4">
            <Link to="/" className="hover:text-blue-600">
              Home
            </Link>
            <Link to="/cart" className="hover:text-blue-600">
              Cart
            </Link>
          </div>
        </nav>

        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/cart" element={<Cart />} />
          <Route path="/checkout" element={<Checkout />} />
        </Routes>
      </Router>
    </CartProvider>
  );
}

export default App;
