
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/useAuth";
import "../styles/Account.css";

const sampleOrders = [
  {
    id: "PMV1001",
    date: "02 Dec 2026",
    product: "Cow Ghee",
    quantity: 2,
    amount: 1500,
    status: "Processing",
  },
  {
    id: "PMV1002",
    date: "25 Nov 2026",
    product: "Bilona Ghee",
    quantity: 1,
    amount: 950,
    status: "Delivered",
  },
];

function Account() {
  const { user, logout, updateProfile } = useAuth();
  const navigate = useNavigate();

  const [activeTab, setActiveTab] = useState("overview");
  const [editMode, setEditMode] = useState(false);
  const [message, setMessage] = useState("");

  const [profile, setProfile] = useState({
    fullName: user?.fullName || "",
    email: user?.email || "",
    mobile: user?.mobile || "",
  });

  if (!user) return null;

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  const handleProfileChange = (e) => {
    const { name, value } = e.target;

    setProfile((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleProfileSave = (e) => {
    e.preventDefault();

    updateProfile(profile);
    setEditMode(false);
    setMessage("Your profile has been updated.");

    setTimeout(() => setMessage(""), 3000);
  };

  return (
    <main className="account-page">
      <div className="account-container">
        <div className="account-heading">
          <p className="account-eyebrow">YOUR PMV ACCOUNT</p>
          <h1>My Account</h1>
          <p>Manage your profile and keep track of your orders.</p>
        </div>

        <div className="account-layout">
          <aside className="account-sidebar">
            <div className="account-user-card">
              <div className="account-avatar">
                {user.fullName.charAt(0).toUpperCase()}
              </div>
              <h3>{user.fullName}</h3>
              <p>{user.email}</p>
            </div>

            <nav className="account-navigation">
              <button
                className={activeTab === "overview" ? "active" : ""}
                onClick={() => setActiveTab("overview")}
              >
                Overview
              </button>

              <button
                className={activeTab === "orders" ? "active" : ""}
                onClick={() => setActiveTab("orders")}
              >
                My Orders
              </button>

              <button
                className={activeTab === "profile" ? "active" : ""}
                onClick={() => setActiveTab("profile")}
              >
                My Profile
              </button>

              <button
                className="account-logout"
                onClick={handleLogout}
              >
                Logout
              </button>
            </nav>
          </aside>

          <section className="account-content">
            {activeTab === "overview" && (
              <div>
                <h2>Welcome, {user.fullName}</h2>
                <p className="account-section-description">
                  Here's a quick overview of your PMV account.
                </p>

                <div className="account-summary-grid">
                  <div className="account-summary-card">
                    <span>Total Orders</span>
                    <strong>{sampleOrders.length}</strong>
                  </div>

                  <div className="account-summary-card">
                    <span>Delivered Orders</span>
                    <strong>
                      {
                        sampleOrders.filter(
                          (order) => order.status === "Delivered"
                        ).length
                      }
                    </strong>
                  </div>
                </div>

                <div className="account-recent-orders">
                  <div className="account-section-heading">
                    <h3>Recent Orders</h3>
                    <button onClick={() => setActiveTab("orders")}>
                      View All
                    </button>
                  </div>

                  {sampleOrders.slice(0, 2).map((order) => (
                    <div className="account-order-row" key={order.id}>
                      <div>
                        <strong>{order.id}</strong>
                        <p>{order.product} × {order.quantity}</p>
                        <small>{order.date}</small>
                      </div>

                      <div className="account-order-right">
                        <strong>₹{order.amount.toLocaleString("en-IN")}</strong>
                        <span
                          className={`order-status ${order.status.toLowerCase()}`}
                        >
                          {order.status}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {activeTab === "orders" && (
              <div>
                <h2>My Orders</h2>
                <p className="account-section-description">
                  View your order history and order status.
                </p>

                {sampleOrders.map((order) => (
                  <div className="account-order-card" key={order.id}>
                    <div className="account-order-card-top">
                      <div>
                        <strong>Order {order.id}</strong>
                        <p>{order.date}</p>
                      </div>

                      <span
                        className={`order-status ${order.status.toLowerCase()}`}
                      >
                        {order.status}
                      </span>
                    </div>

                    <div className="account-order-card-bottom">
                      <div>
                        <strong>{order.product}</strong>
                        <p>Quantity: {order.quantity}</p>
                      </div>

                      <strong>
                        ₹{order.amount.toLocaleString("en-IN")}
                      </strong>
                    </div>
                  </div>
                ))}
              </div>
            )}

            {activeTab === "profile" && (
              <div>
                <h2>My Profile</h2>
                <p className="account-section-description">
                  View and update your personal information.
                </p>

                {message && (
                  <p className="account-success-message">{message}</p>
                )}

                <form
                  className="account-profile-form"
                  onSubmit={handleProfileSave}
                >
                  <div className="account-profile-field">
                    <label htmlFor="fullName">Full Name</label>
                    <input
                      id="fullName"
                      name="fullName"
                      value={profile.fullName}
                      onChange={handleProfileChange}
                      disabled={!editMode}
                      required
                    />
                  </div>

                  <div className="account-profile-field">
                    <label htmlFor="email">Email Address</label>
                    <input
                      id="email"
                      name="email"
                      type="email"
                      value={profile.email}
                      onChange={handleProfileChange}
                      disabled={!editMode}
                      required
                    />
                  </div>

                  <div className="account-profile-field">
                    <label htmlFor="mobile">Mobile Number</label>
                    <input
                      id="mobile"
                      name="mobile"
                      value={profile.mobile}
                      onChange={handleProfileChange}
                      disabled={!editMode}
                      required
                    />
                  </div>

                  {editMode ? (
                    <div className="account-profile-actions">
                      <button type="submit" className="account-save-btn">
                        Save Changes
                      </button>

                      <button
                        type="button"
                        className="account-cancel-btn"
                        onClick={() => {
                          setProfile({
                            fullName: user.fullName,
                            email: user.email,
                            mobile: user.mobile,
                          });
                          setEditMode(false);
                        }}
                      >
                        Cancel
                      </button>
                    </div>
                  ) : (
                    <button
                      type="button"
                      className="account-save-btn"
                      onClick={() => setEditMode(true)}
                    >
                      Edit Profile
                    </button>
                  )}
                </form>
              </div>
            )}
          </section>
        </div>
      </div>
    </main>
  );
}

export default Account;
