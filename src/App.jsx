
import { useState } from "react";
import { BrowserRouter, Link, Route, Routes } from "react-router-dom";
import { useSelector } from "react-redux";

import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

import Home from "./Home";
import Veg from "./Veg";
import NonVeg from "./NonVeg";
import AboutUs from "./AboutUs";
import Cart from "./Cart";

import "./App.css";

function App() {
  const [search, setSearch] = useState("");

  const cartItems = useSelector(
    (globalState) => globalState.cart
  );

  const totalItems = cartItems.reduce(
    (total, item) => total + item.quantity,
    0
  );

  return (
    <BrowserRouter>

      <nav className="navbar">

        <h2>FreshMart 🛒</h2>

        <div className="nav-links">
          <Link to="/home">Home</Link>
          <Link to="/veg">Veg</Link>
          <Link to="/nonveg">NonVeg</Link>
          <Link to="/aboutus">About Us</Link>
          <Link to="/cart">Cart ({totalItems})</Link>
        </div>

        <input
          type="text"
          placeholder="Search products..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="search-bar"
        />

      </nav>

      <Routes>

        <Route
          path="/"
          element={<Home search={search} />}
        />

        <Route
          path="/home"
          element={<Home search={search} />}
        />

        <Route
          path="/veg"
          element={<Veg search={search} />}
        />

        <Route
          path="/nonveg"
          element={<NonVeg search={search} />}
        />

        <Route
          path="/aboutus"
          element={<AboutUs />}
        />

        <Route
          path="/cart"
          element={<Cart />}
        />

      </Routes>

      <ToastContainer
        position="top-right"
        autoClose={2000}
        theme="colored"
      />

    </BrowserRouter>
  );
}

export default App;
