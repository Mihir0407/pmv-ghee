
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  X,
  Plus,
  Minus,
  Trash2,
  ShoppingBag,
} from "lucide-react";

import { useCart } from "../context/useCart";
import { useAuth } from "../context/useAuth";

import "../styles/CartDrawer.css";
import "../styles/Cart.css";

function CartDrawer() {
  const {
    cartItems,
    cartTotal,
    cartCount,
    isCartOpen,
    closeCart,
    removeFromCart,
    updateQuantity,
  } = useCart();

  const { isAuthenticated } = useAuth();
  const navigate = useNavigate();

  const [showLoginPopup, setShowLoginPopup] = useState(false);

  // Handle checkout
  const handleCheckout = () => {
    closeCart();

    if (!isAuthenticated) {
      setShowLoginPopup(true);
      return;
    }

    navigate("/checkout");
  };

  // Navigate to login or signup
  const handleAuthNavigation = (path) => {
    setShowLoginPopup(false);

    navigate(path, {
      state: { from: "/checkout" },
    });
  };

  if (!isCartOpen && !showLoginPopup) return null;

  return (
    <>
      {/* Cart Overlay */}
      {isCartOpen && (
        <div
          className="cart-drawer-overlay"
          onClick={closeCart}
        ></div>
      )}

      {/* Cart Drawer */}
      {isCartOpen && (
        <aside className="cart-drawer">

          {/* Header */}
          <div className="cart-drawer-header">
            <div>
              <span className="cart-drawer-eyebrow">
                PMV GHEE
              </span>

              <h2>Your Shopping Bag</h2>

              <p>{cartCount} item(s) in your bag</p>
            </div>

            <button
              className="cart-drawer-close"
              onClick={closeCart}
              aria-label="Close cart"
            >
              <X size={24} />
            </button>
          </div>

          {/* Items */}
          <div className="cart-drawer-body">
            {cartItems.length === 0 ? (
              <div className="cart-drawer-empty">
                <ShoppingBag
                  size={48}
                  strokeWidth={1.3}
                />

                <h3>Your bag is empty</h3>

                <p>
                  Discover the goodness of traditional ghee.
                </p>

                <button
                  onClick={closeCart}
                  className="drawer-shop-btn"
                >
                  Continue Shopping
                </button>
              </div>
            ) : (
              cartItems.map((item) => (
                <div
                  className="drawer-cart-item"
                  key={item.cartItemId}
                >

                  {/* Image */}
                  <div className="drawer-item-image">
                    <img
                      src={item.image}
                      alt={item.name}
                    />
                  </div>

                  {/* Details */}
                  <div className="drawer-item-details">
                    <h3>{item.name}</h3>

                    <p className="drawer-item-weight">
                      {item.weight}
                    </p>

                    <p className="drawer-item-price">
                      ₹{item.price.toLocaleString("en-IN")}
                    </p>

                    {/* Quantity */}
                    <div className="drawer-item-actions">
                      <div className="drawer-quantity">

                        <button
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

                      {/* Remove */}
                      <button
                        className="drawer-remove-btn"
                        onClick={() =>
                          removeFromCart(item.cartItemId)
                        }
                        aria-label="Remove item"
                      >
                        <Trash2 size={16} />
                      </button>
                    </div>
                  </div>

                  {/* Item Total */}
                  <div className="drawer-item-total">
                    ₹
                    {(
                      item.price * item.quantity
                    ).toLocaleString("en-IN")}
                  </div>

                </div>
              ))
            )}
          </div>

          {/* Footer */}
          {cartItems.length > 0 && (
            <div className="cart-drawer-footer">

              <div className="drawer-subtotal">
                <span>Subtotal</span>

                <span>
                  ₹{cartTotal.toLocaleString("en-IN")}
                </span>
              </div>

              <p className="drawer-delivery-note">
                Delivery charges will be calculated at checkout.
              </p>

              <Link
                to="/cart"
                className="drawer-view-cart-btn"
                onClick={closeCart}
              >
                View Full Cart
              </Link>

              <button
                className="drawer-checkout-btn"
                onClick={handleCheckout}
              >
                Proceed to Checkout
              </button>

              <button
                className="drawer-continue-btn"
                onClick={closeCart}
              >
                Continue Shopping
              </button>

            </div>
          )}

        </aside>
      )}

      {/* Login / Signup Popup */}
      {showLoginPopup && (
        <div
          className="checkout-auth-overlay"
          onClick={() => setShowLoginPopup(false)}
        >
          <div
            className="checkout-auth-modal"
            onClick={(e) => e.stopPropagation()}
          >

            <button
              className="checkout-auth-close"
              onClick={() => setShowLoginPopup(false)}
              aria-label="Close popup"
            >
              <X size={20} />
            </button>

            <div className="checkout-auth-icon">
              <ShoppingBag size={28} />
            </div>

            <h2>Almost There!</h2>

            <p>
              Please login or create an account before
              proceeding to checkout.
            </p>

            <button
              className="checkout-auth-primary"
              onClick={() =>
                handleAuthNavigation("/login")
              }
            >
              Login to Continue
            </button>

            <button
              className="checkout-auth-secondary"
              onClick={() =>
                handleAuthNavigation("/signup")
              }
            >
              Create an Account
            </button>

            <button
              className="checkout-auth-cancel"
              onClick={() => setShowLoginPopup(false)}
            >
              Continue Shopping
            </button>

          </div>
        </div>
      )}
    </>
  );
}

export default CartDrawer;
