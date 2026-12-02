
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  ShoppingBag,
  ArrowLeft,
  Plus,
  Minus,
  Trash2,
  ShieldCheck,
  X,
  UserRound,
  LockKeyhole,
} from "lucide-react";

import { useCart } from "../context/useCart";
import { useAuth } from "../context/useAuth.jsx";
import "../styles/Cart.css";

function Cart() {
  const navigate = useNavigate();

  const {
    cartItems,
    removeFromCart,
    updateQuantity,
    cartTotal,
  } = useCart();

  const { isAuthenticated } = useAuth();

  const [showLoginPopup, setShowLoginPopup] = useState(false);

  const cartCount = cartItems.reduce(
    (total, item) => total + item.quantity,
    0
  );

  const formatPrice = (price) =>
    `₹${price.toLocaleString("en-IN")}`;

  const handleCheckout = () => {
    if (cartItems.length === 0) return;

    if (!isAuthenticated) {
      setShowLoginPopup(true);
      return;
    }

    navigate("/checkout");
  };

  const handleAuthNavigation = (path) => {
    navigate(path, {
      state: { from: "/checkout" },
    });
  };

  if (cartItems.length === 0) {
    return (
      <main className="cart-page">
        <div className="cart-page-container">
          <div className="cart-page-heading">
            <span className="cart-eyebrow">YOUR SHOPPING BAG</span>
            <h1>Your Cart</h1>
            <p>A little goodness goes a long way.</p>
          </div>

          <div className="empty-cart">
            <div className="empty-cart-icon">
              <ShoppingBag size={42} strokeWidth={1.2} />
            </div>

            <span className="empty-cart-label">
              YOUR BAG IS WAITING
            </span>

            <h2>Your cart is empty</h2>

            <p>
              Discover the richness of traditional ghee
              and bring home the goodness of PMV.
            </p>

            <Link to="/products" className="cart-primary-btn">
              Explore Our Collection
            </Link>

            <Link to="/" className="empty-cart-home-link">
              Return to Home
            </Link>
          </div>
        </div>
      </main>
    );
  }

  return (
    <main className="cart-page">
      <div className="cart-page-container">

        <div className="cart-page-heading">
          <span className="cart-eyebrow">YOUR SHOPPING BAG</span>
          <h1>Your Cart</h1>
          <p>Review your selection before proceeding.</p>
        </div>

        <Link to="/products" className="cart-back-link">
          <ArrowLeft size={16} />
          Continue Shopping
        </Link>

        <div className="cart-layout">

          <section className="cart-items-section">
            <div className="cart-section-heading">
              <div>
                <h2>Your Selection</h2>
                <p>Your chosen PMV goodness</p>
              </div>

              <span className="cart-items-count">
                {cartCount} {cartCount === 1 ? "Item" : "Items"}
              </span>
            </div>

            <div className="cart-products-list">
              {cartItems.map((item) => (
                <article
                  className="cart-item"
                  key={item.cartItemId}
                >
                  <div className="cart-item-image">
                    <img src={item.image} alt={item.name} />
                  </div>

                  <div className="cart-item-details">
                    <div className="cart-item-info">
                      <h3>{item.name}</h3>

                      <p className="cart-item-weight">
                        Weight: {item.weight}
                      </p>

                      <p className="cart-item-unit-price">
                        {formatPrice(item.price)}
                      </p>
                    </div>

                    <div className="cart-item-actions">
                      <div className="quantity-control">
                        <button
                          type="button"
                          onClick={() =>
                            updateQuantity(
                              item.cartItemId,
                              item.quantity - 1
                            )
                          }
                          disabled={item.quantity <= 1}
                          aria-label="Decrease quantity"
                        >
                          <Minus size={14} />
                        </button>

                        <span>{item.quantity}</span>

                        <button
                          type="button"
                          onClick={() =>
                            updateQuantity(
                              item.cartItemId,
                              item.quantity + 1
                            )
                          }
                          aria-label="Increase quantity"
                        >
                          <Plus size={14} />
                        </button>
                      </div>

                      <button
                        type="button"
                        className="remove-cart-item"
                        onClick={() =>
                          removeFromCart(item.cartItemId)
                        }
                      >
                        <Trash2 size={15} />
                        Remove
                      </button>
                    </div>
                  </div>

                  <div className="cart-item-total">
                    {formatPrice(item.price * item.quantity)}
                  </div>
                </article>
              ))}
            </div>

            <div className="cart-bottom-note">
              <ShieldCheck size={18} />
              <span>
                Pure goodness, carefully packed for your home.
              </span>
            </div>
          </section>

          <aside className="cart-summary">
            <div className="cart-summary-heading">
              <span className="cart-eyebrow">YOUR ORDER</span>
              <h2>Order Summary</h2>
            </div>

            <div className="summary-row">
              <span>Items ({cartCount})</span>
              <span>{formatPrice(cartTotal)}</span>
            </div>

            <div className="summary-row">
              <span>Delivery Charges</span>
              <span className="delivery-note">
                Calculated later
              </span>
            </div>

            <div className="summary-divider"></div>

            <div className="summary-total">
              <span>Subtotal</span>
              <span>{formatPrice(cartTotal)}</span>
            </div>

            <button
              type="button"
              className="checkout-btn"
              onClick={handleCheckout}
            >
              Proceed to Checkout
            </button>

            <p className="cart-summary-note">
              Delivery charges will be calculated at checkout.
            </p>

            <div className="cart-payment-info">
              <ShieldCheck size={17} />
              <span>Secure checkout experience</span>
            </div>
          </aside>
        </div>
      </div>

      {/* Login Required Popup */}
      {showLoginPopup && (
        <div
          className="checkout-auth-overlay"
          onClick={() => setShowLoginPopup(false)}
        >
          <div
            className="checkout-auth-modal"
            onClick={(e) => e.stopPropagation()}
            role="dialog"
            aria-modal="true"
            aria-labelledby="checkout-auth-title"
          >
            <button
              type="button"
              className="checkout-auth-close"
              onClick={() => setShowLoginPopup(false)}
              aria-label="Close popup"
            >
              <X size={21} />
            </button>

            <div className="checkout-auth-icon">
              <LockKeyhole size={27} />
            </div>

            <span className="cart-eyebrow">
              ONE MORE STEP
            </span>

            <h2 id="checkout-auth-title">
              Login Required
            </h2>

            <p>
              Please login to your PMV account or create a new
              account before proceeding with checkout.
            </p>

            <button
              type="button"
              className="checkout-auth-primary"
              onClick={() => handleAuthNavigation("/login")}
            >
              <UserRound size={17} />
              Login to Your Account
            </button>

            <button
              type="button"
              className="checkout-auth-secondary"
              onClick={() => handleAuthNavigation("/signup")}
            >
              Create a New Account
            </button>

            <button
              type="button"
              className="checkout-auth-cancel"
              onClick={() => setShowLoginPopup(false)}
            >
              Continue Shopping
            </button>
          </div>
        </div>
      )}
    </main>
  );
}

export default Cart;
