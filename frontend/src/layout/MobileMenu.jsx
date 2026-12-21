
import React, { useState, useEffect, useRef } from "react";
import { NavLink, useLocation } from "react-router-dom";

import { Menu, X, Home, ShoppingBag, Grid2X2, Package, UserRound, ShoppingCart, Heart,  ChevronRight, Store, Tag } from "lucide-react";


const MobileMenu = () => {
  const [isOpen, setIsOpen] = useState(false);
  const menuRef = useRef(null);
  const triggerRef = useRef(null);
  const location = useLocation();
  const closeMenu = () => { setIsOpen(false)};
  useEffect(() => {
    setIsOpen(false);
  }, [location.pathname, location.search]);
  useEffect(() => {
    if (!isOpen) return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const focusTimer = requestAnimationFrame(() => {
      const firstLink = menuRef.current?.querySelector("a");
      firstLink?.focus();
    });
    const handleKeyDown = (e) => {
      if (e.key === "Escape") {
        e.preventDefault();
        setIsOpen(false);
        triggerRef.current?.focus();
        return;
      }
      if (e.key === "Tab") {
        const focusableElements = menuRef.current?.querySelectorAll('a[href], button:not([disabled])');
        if (!focusableElements?.length) return;
        const first = focusableElements[0];
        const last = focusableElements[focusableElements.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if ( !e.shiftKey && document.activeElement === last ) {
          e.preventDefault();
          first.focus();
        }
      }
    };
    document.addEventListener("keydown", handleKeyDown);
    return () => {
      cancelAnimationFrame(focusTimer);
      document.body.style.overflow = previousOverflow;
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen]);
  const handleClose = () => {
    setIsOpen(false);
    triggerRef.current?.focus();
  };
  const navClass = ({ isActive }) =>
    isActive ? "mobile-nav-link mobile-active" : "mobile-nav-link";
  return (
    <div className="mobile-menu">
      <button
        ref={triggerRef}
        type="button"
        className={`mobile-menu-toggle ${isOpen ? "menu-is-open" : ""}`}
        onClick={() => setIsOpen((previous) => !previous)}
        aria-label={isOpen ? "Close navigation menu" : "Open navigation menu"}
        aria-expanded={isOpen}
        aria-controls="mobile-navigation"
        aria-haspopup="dialog"
      >
        {isOpen ? <X size={25} /> : <Menu size={25} />}
      </button>
      <div
        className={`mobile-overlay ${isOpen ? "show-overlay" : ""}`}
        onClick={handleClose}
        aria-hidden="true"
      />
      <aside
        ref={menuRef}
        id="mobile-navigation"
        className={`mobile-menu-panel ${ isOpen ? "open" : ""}`}
        role="dialog"
        aria-modal="true"
        aria-label="SHOP-MART mobile navigation"
        aria-hidden={!isOpen}
        inert={!isOpen}
      >
        <div className="mobile-menu-header">
          <NavLink to="/"  className="mobile-brand" onClick={closeMenu} tabIndex={isOpen ? 0 : -1}  aria-label="SHOP-MART home">
            <div className="mobile-brand-icon">
              <Store size={23} />
            </div>
            <div>
              <h2>SHOP-MART</h2>
              <span>Your Shopping Destination</span>
            </div>
          </NavLink>
          <button type="button" className="mobile-close-btn" onClick={handleClose} aria-label="Close navigation menu" tabIndex={isOpen ? 0 : -1} >
            <X size={22} />
          </button>
        </div>
        <div className="mobile-menu-content">
          <p className="mobile-section-title"> MAIN MENU</p>
          <ul className="mobile-nav-links">
            <li>
              <NavLink to="/" end className={navClass} onClick={closeMenu}>
                <span className="mobile-link-icon">
                  <Home size={20} />
                </span>
                <span className="mobile-link-text">Home</span>
                <ChevronRight className="mobile-chevron" size={17} />
              </NavLink>
            </li>
            <li>
              <NavLink to="/shop" className={navClass} onClick={closeMenu}>
                <span className="mobile-link-icon">
                  <ShoppingBag size={20} />
                </span>
                <span className="mobile-link-text">Products</span>
                <ChevronRight className="mobile-chevron" size={17} />
              </NavLink>
            </li>
            <li>
              <NavLink to="/categories" className={navClass} onClick={closeMenu}>
                <span className="mobile-link-icon">
                  <Grid2X2 size={20} />
                </span>
                <span className="mobile-link-text">Categories</span>
                <ChevronRight className="mobile-chevron" size={17} />
              </NavLink>
            </li>
            <li>
              <NavLink to="/deals" className={navClass} onClick={closeMenu}>
                <span className="mobile-link-icon">
                  <Tag size={20} />
                </span>
                <span className="mobile-link-text">Deals</span>
                <ChevronRight className="mobile-chevron" size={17} />
              </NavLink>
            </li>
            <li>
              <NavLink to="/orders"className={navClass} onClick={closeMenu}>
                <span className="mobile-link-icon">
                  <Package size={20} />
                </span>
                <span className="mobile-link-text"> My Orders</span>
                <ChevronRight className="mobile-chevron" size={17} />
              </NavLink>
            </li>
          </ul>
          <div className="mobile-menu-divider" />
          <p className="mobile-section-title"> MY SHOPPING</p>
          <ul className="mobile-nav-links">
            <li>
              <NavLink to="/account" className={navClass} onClick={closeMenu}>
                <span className="mobile-link-icon">
                  <UserRound size={20} />
                </span>
                <span className="mobile-link-text"> My Account </span>
                <ChevronRight className="mobile-chevron" size={17} />
              </NavLink>
            </li>
            <li>
              <NavLink to="/cart" className={navClass} onClick={closeMenu}>
                <span className="mobile-link-icon">
                  <ShoppingCart size={20} />
                </span>
                <span className="mobile-link-text"> Shopping Cart</span>
                <ChevronRight className="mobile-chevron" size={17} />
              </NavLink>
            </li>
            <li>
              <NavLink to="/wishlist" className={navClass}  onClick={closeMenu}>
                <span className="mobile-link-icon">
                  <Heart size={20} />
                </span>
                <span className="mobile-link-text"> My Wishlist</span>
                <ChevronRight className="mobile-chevron" size={17} />
              </NavLink>
            </li>
          </ul>
        </div>
        <div className="mobile-menu-footer">
          <div className="mobile-footer-icon">
            <Heart size={17} fill="currentColor" />
          </div>
          <div>
            <p>Thank you for shopping with us!</p>
            <span>SHOP-MART • Your favourite store</span>
          </div>
        </div>
      </aside>
    </div>
  );
};

export default MobileMenu;
