
import { useState } from "react";
import { Link, NavLink } from "react-router-dom";
import {
  Menu,
  X,
  ShoppingBag,
  UserRound,
} from "lucide-react";

import { useCart } from "../context/useCart";
import { useAuth } from "../context/useAuth";

import "../styles/Navbar.css";
import logo from "../assets/images/pmv-logo.png";

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  const { cartCount } = useCart();
  const { isAuthenticated } = useAuth();

  const links = [
    { name: "Home", path: "/" },
    { name: "Our Products", path: "/products" },
    { name: "About Us", path: "/about" },
    { name: "Contact Us", path: "/contact" },
  ];

  const closeMenu = () => setMenuOpen(false);

  return (
    <nav className="navbar">
      <div className="navbar-container">
        <Link to="/" className="navbar-logo" onClick={closeMenu}>
          <img src={logo} alt="Patel Mohanlal Virchand & Sons" />
        </Link>

        <div className={`navbar-links ${menuOpen ? "active" : ""}`}>
          {links.map((link) => (
            <NavLink
              key={link.name}
              to={link.path}
              onClick={closeMenu}
              className={({ isActive }) =>
                isActive ? "nav-link active-link" : "nav-link"
              }
            >
              {link.name}
            </NavLink>
          ))}

          <div className="mobile-auth-links">
            {isAuthenticated ? (
              <Link
                to="/account"
                className="mobile-login"
                onClick={closeMenu}
              >
                My Account
              </Link>
            ) : (
              <>
                <Link
                  to="/login"
                  className="mobile-login"
                  onClick={closeMenu}
                >
                  Login
                </Link>

                <Link
                  to="/signup"
                  className="mobile-signup"
                  onClick={closeMenu}
                >
                  Sign Up
                </Link>
              </>
            )}
          </div>
        </div>

        <div className="navbar-actions">
          <Link to="/cart" className="cart-link" onClick={closeMenu}>
            <div className="cart-icon-wrapper">
              <ShoppingBag size={22} />
              {cartCount > 0 && (
                <span className="cart-count">{cartCount}</span>
              )}
            </div>
            <span>Cart</span>
          </Link>

          {isAuthenticated ? (
            <Link
              to="/account"
              className="login-link account-nav-link"
              onClick={closeMenu}
            >
              <UserRound size={18} />
              Account
            </Link>
          ) : (
            <>
              <Link
                to="/login"
                className="login-link"
                onClick={closeMenu}
              >
                Login
              </Link>

              <Link
                to="/signup"
                className="signup-link"
                onClick={closeMenu}
              >
                Sign Up
              </Link>
            </>
          )}

          <button
            className="menu-toggle"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Toggle navigation"
            aria-expanded={menuOpen}
          >
            {menuOpen ? <X size={26} /> : <Menu size={26} />}
          </button>
        </div>
      </div>
    </nav>
  );
}

export default Navbar;
