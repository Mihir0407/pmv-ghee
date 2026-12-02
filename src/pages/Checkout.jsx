
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { ArrowLeft, ShieldCheck, MapPin, CreditCard } from "lucide-react";

import { useCart } from "../context/useCart";
import { useAuth } from "../context/useAuth.jsx";

import "../styles/Checkout.css";

function Checkout() {
  const navigate = useNavigate();
  const { cartItems, cartTotal } = useCart();
  const { user } = useAuth();

  const [address, setAddress] = useState({
    fullName: user?.fullName || "",
    mobile: user?.mobile || "",
    email: user?.email || "",
    house: "",
    street: "",
    landmark: "",
    city: "",
    state: "",
    pincode: "",
  });

  const [error, setError] = useState("");

  const formatPrice = (price) =>
    `₹${price.toLocaleString("en-IN")}`;

  const handleChange = (e) => {
    const { name, value } = e.target;

    setAddress((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setError("");

    if (!/^[6-9]\d{9}$/.test(address.mobile)) {
      setError("Please enter a valid 10-digit mobile number.");
      return;
    }

    if (!/^\d{6}$/.test(address.pincode)) {
      setError("Please enter a valid 6-digit PIN code.");
      return;
    }

    if (cartItems.length === 0) {
      navigate("/products");
      return;
    }

    // Payment and order creation will be connected to the backend later.
    setError(
      "Your address is valid. Razorpay payment and order placement will be enabled after backend integration."
    );
  };

  if (cartItems.length === 0) {
    return (
      <main className="checkout-page">
        <div className="checkout-empty">
          <h2>Your cart is empty</h2>
          <p>Add products before proceeding to checkout.</p>
          <Link to="/products" className="checkout-submit-btn">
            Explore Products
          </Link>
        </div>
      </main>
    );
  }

  return (
    <main className="checkout-page">
      <div className="checkout-container">

        <div className="checkout-heading">
          <span className="cart-eyebrow">COMPLETE YOUR ORDER</span>
          <h1>Checkout</h1>
          <p>Just a few details before your PMV goodness reaches home.</p>
        </div>

        <Link to="/cart" className="checkout-back-link">
          <ArrowLeft size={16} />
          Back to Cart
        </Link>

        <form onSubmit={handleSubmit} className="checkout-layout">

          {/* Delivery Address */}
          <div className="checkout-main">

            <section className="checkout-section">
              <div className="checkout-section-heading">
                <div className="checkout-section-icon">
                  <MapPin size={20} />
                </div>

                <div>
                  <h2>Delivery Address</h2>
                  <p>Where should we deliver your order?</p>
                </div>
              </div>

              <div className="checkout-fields-grid">

                <div className="checkout-field checkout-field-full">
                  <label htmlFor="fullName">Full Name *</label>
                  <input
                    id="fullName"
                    name="fullName"
                    value={address.fullName}
                    onChange={handleChange}
                    placeholder="Enter your full name"
                    required
                  />
                </div>

                <div className="checkout-field">
                  <label htmlFor="mobile">Mobile Number *</label>
                  <input
                    id="mobile"
                    name="mobile"
                    type="tel"
                    maxLength={10}
                    value={address.mobile}
                    onChange={handleChange}
                    placeholder="10-digit mobile number"
                    required
                  />
                </div>

                <div className="checkout-field">
                  <label htmlFor="email">Email Address *</label>
                  <input
                    id="email"
                    name="email"
                    type="email"
                    value={address.email}
                    onChange={handleChange}
                    placeholder="Enter email address"
                    required
                  />
                </div>

                <div className="checkout-field checkout-field-full">
                  <label htmlFor="house">House / Flat / Building *</label>
                  <input
                    id="house"
                    name="house"
                    value={address.house}
                    onChange={handleChange}
                    placeholder="House number, flat or building name"
                    required
                  />
                </div>

                <div className="checkout-field checkout-field-full">
                  <label htmlFor="street">Area / Street *</label>
                  <input
                    id="street"
                    name="street"
                    value={address.street}
                    onChange={handleChange}
                    placeholder="Enter area or street"
                    required
                  />
                </div>

                <div className="checkout-field checkout-field-full">
                  <label htmlFor="landmark">Landmark (Optional)</label>
                  <input
                    id="landmark"
                    name="landmark"
                    value={address.landmark}
                    onChange={handleChange}
                    placeholder="Nearby landmark"
                  />
                </div>

                <div className="checkout-field">
                  <label htmlFor="city">City *</label>
                  <input
                    id="city"
                    name="city"
                    value={address.city}
                    onChange={handleChange}
                    placeholder="Enter city"
                    required
                  />
                </div>

                <div className="checkout-field">
                  <label htmlFor="state">State *</label>
                  <input
                    id="state"
                    name="state"
                    value={address.state}
                    onChange={handleChange}
                    placeholder="Enter state"
                    required
                  />
                </div>

                <div className="checkout-field">
                  <label htmlFor="pincode">PIN Code *</label>
                  <input
                    id="pincode"
                    name="pincode"
                    type="text"
                    inputMode="numeric"
                    maxLength={6}
                    value={address.pincode}
                    onChange={handleChange}
                    placeholder="6-digit PIN code"
                    required
                  />
                </div>

              </div>
            </section>

            {/* Payment Method */}
            <section className="checkout-section">
              <div className="checkout-section-heading">
                <div className="checkout-section-icon">
                  <CreditCard size={20} />
                </div>

                <div>
                  <h2>Payment Method</h2>
                  <p>Choose your payment method.</p>
                </div>
              </div>

              <div className="checkout-payment-option">
                <input
                  type="radio"
                  id="razorpay"
                  name="payment"
                  value="razorpay"
                  checked
                  readOnly
                />

                <label htmlFor="razorpay">
                  <span className="razorpay-title">Razorpay</span>
                  <span>
                    Pay securely using UPI, cards, net banking and more.
                  </span>
                </label>

                <span className="razorpay-selected">Selected</span>
              </div>
            </section>

            {error && (
              <div className="checkout-message">
                {error}
              </div>
            )}

          </div>

          {/* Order Summary */}
          <aside className="checkout-summary">
            <span className="cart-eyebrow">YOUR ORDER</span>
            <h2>Order Summary</h2>

            <div className="checkout-summary-products">
              {cartItems.map((item) => (
                <div className="checkout-product" key={item.cartItemId}>
                  <div className="checkout-product-image">
                    <img src={item.image} alt={item.name} />
                    <span>{item.quantity}</span>
                  </div>

                  <div className="checkout-product-info">
                    <h3>{item.name}</h3>
                    <p>{item.weight}</p>
                    <strong>
                      {formatPrice(item.price * item.quantity)}
                    </strong>
                  </div>
                </div>
              ))}
            </div>

            <div className="checkout-summary-divider" />

            <div className="checkout-price-row">
              <span>Subtotal</span>
              <span>{formatPrice(cartTotal)}</span>
            </div>

            <div className="checkout-price-row">
              <span>Delivery Charges</span>
              <span className="checkout-pending">
                To be confirmed
              </span>
            </div>

            <div className="checkout-summary-divider" />

            <div className="checkout-final-total">
              <span>Product Total</span>
              <strong>{formatPrice(cartTotal)}</strong>
            </div>

            <p className="checkout-delivery-note">
              Delivery charges will be confirmed before payment.
            </p>

            <button type="submit" className="checkout-submit-btn">
              Continue to Payment
            </button>

            <div className="checkout-secure-note">
              <ShieldCheck size={17} />
              <span>Secure payment powered by Razorpay</span>
            </div>

            <p className="checkout-terms-note">
              By continuing, you agree to PMV's Terms and Conditions.
            </p>
          </aside>

        </form>
      </div>
    </main>
  );
}

export default Checkout;
