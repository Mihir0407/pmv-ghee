
import { Menu, Bell, ExternalLink } from "lucide-react";
import { useLocation, Link } from "react-router-dom";

function AdminNavbar({ onMenuClick }) {
  const location = useLocation();

  const pageNames = {
    "/admin": "Dashboard",
    "/admin/orders": "Orders",
    "/admin/customers": "Customers",
  };

  const pageTitle = pageNames[location.pathname] || "Admin";

  return (
    <header className="admin-navbar">
      <div className="admin-navbar-left">
        <button
          className="admin-menu-toggle"
          onClick={onMenuClick}
          aria-label="Open menu"
        >
          <Menu size={22} />
        </button>

        <div>
          <p className="admin-navbar-label">PMV GHEE / ADMIN</p>
          <h2>{pageTitle}</h2>
        </div>
      </div>

      <div className="admin-navbar-right">
        <Link
          to="/"
          target="_blank"
          rel="noreferrer"
          className="admin-website-link"
        >
          <ExternalLink size={17} />
          <span>View Website</span>
        </Link>

        <button
          className="admin-notification"
          aria-label="Notifications"
        >
          <Bell size={19} />
        </button>

        <div className="admin-profile">
          <div className="admin-avatar">A</div>
          <div className="admin-profile-info">
            <strong>Administrator</strong>
            <small>Admin</small>
          </div>
        </div>
      </div>
    </header>
  );
}

export default AdminNavbar;
