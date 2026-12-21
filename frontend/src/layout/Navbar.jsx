
import React, { useState } from "react";
import { NavLink, useNavigate } from "react-router-dom";
import { Search, UserRound, Heart, ShoppingCart } from "lucide-react";
import pic from "../assets/Shop-Mart Logo.png";
import MobileMenu from "./MobileMenu";

const Navbar = () => {
  const navigate = useNavigate();
  const [searchQuery, setSearchQuery] = useState("");
  const navClass = ({ isActive }) => isActive ? "active" : "";

  const handleSearch = (e) => {
    e.preventDefault();
    const query = searchQuery.trim();
    if (!query) return;
    navigate(`/search?q=${encodeURIComponent(query)}`);
    setSearchQuery("");
  };

  return (
    <header className="navbar">
      <nav
        className="navbar-container"
        aria-label="Main navigation"
      >
        <div className="navbar-top">
          <MobileMenu />
          <NavLink to="/"  className="navbar-logo" aria-label="SHOP-MART home">
            <img src={pic} alt="SHOP-MART" />
          </NavLink>
          <form className="navbar-search" onSubmit={handleSearch} role="search">
            <input
              type="search"
              name="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search products..."
              aria-label="Search products"
            />
            <button type="submit" aria-label="Submit search" disabled={!searchQuery.trim()}>
              <Search size={20} />
            </button>
          </form>
          <div className="navbar-actions" aria-label="Customer navigation" >
            <NavLink to="/cart" aria-label="Shopping cart"  title="Shopping cart">
              <ShoppingCart size={22} />
            </NavLink>
            <NavLink to="/wishlist" aria-label="Wishlist" title="Wishlist">
              <Heart size={22} />
            </NavLink>
            <NavLink to="/account" aria-label="My account" title="My account">
              <UserRound size={22} />
            </NavLink>
          </div>
        </div>
        <ul className="navbar-links" aria-label="Website pages" >
          <li>
            <NavLink to="/" end className={navClass} >
              Home
            </NavLink>
          </li>
          <li>
            <NavLink to="/shop" className={navClass}>
              Shop
            </NavLink>
          </li>
          <li>
            <NavLink to="/categories"  className={navClass} >
              Categories
            </NavLink>
          </li>
          <li>
            <NavLink to="/deals" className={navClass} >
              Deals
            </NavLink>
          </li>
        </ul>
      </nav>
    </header>
  );
};

export default Navbar;
