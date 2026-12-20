
import React from 'react'
import { NavLink } from "react-router-dom"
import pic from "../assets/Shop-Mart Logo.png"
import { Search, UserRound, Heart, ShoppingCart } from 'lucide-react'

const Navbar = () => {
  const navClass = ({ isActive }) => isActive ? "active" : "";
  const handleSearch = (e) => {
  e.preventDefault();
  const query = e.currentTarget.elements.search.value.trim();
  if (!query) return;
  window.location.href = `/search?q=${encodeURIComponent(query)}`;
};

  return (
    <header className="navbar">
      <nav className="navbar-container">
        <div className="navbar-top">
          <div className="navbar-logo">
            <img src={pic} alt="SHOP-MART Home" />
          </div>
          <form className="navbar-search" onSubmit={handleSearch}>
            <input
              type="search"
              name="search"
              placeholder="Search products..."
              aria-label="Search products"
              />
            <button type="submit" aria-label="Search">
              <Search size={20} />
            </button>
          </form>


          <div className="navbar-actions">
            <NavLink to="/cart" aria-label="Shopping-cart">
              <ShoppingCart size={22} />
            </NavLink>
            <NavLink to="/wishlist" aria-label="Wishlist">
              <Heart size={22} />
            </NavLink>
            <NavLink to="/account" aria-label="Account">
              <UserRound size={22} />
            </NavLink>
          </div>
        </div>


        <ul className="navbar-links">
          <li>
            <NavLink to="/" end className={navClass}>
              Home
            </NavLink>
          </li>
          <li>
            <NavLink to="/shop" className={navClass}>
              Shop
            </NavLink>
          </li>
          <li>
            <NavLink to="/categories" className={navClass}>
              Categories
            </NavLink>
          </li>
          <li>
            <NavLink to="/deals" className={navClass}>
              Deals
            </NavLink>
          </li>
        </ul>
      </nav>
    </header>
  )
}

export default Navbar
