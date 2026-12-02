
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Eye, EyeOff, LockKeyhole } from "lucide-react";

function AdminLogin() {
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");

  const handleLogin = (e) => {
    e.preventDefault();

    if (!email.trim() || !password.trim()) {
      setError("Please enter your email and password.");
      return;
    }

    sessionStorage.setItem("pmv-admin-auth", "true");
    navigate("/admin", { replace: true });
  };

  return (
    <main className="admin-login-page">
      <div className="admin-login-card">
        <div className="admin-login-logo">
          <span>PMV</span>
          <small>GHEE ADMINISTRATION</small>
        </div>

        <div className="admin-login-icon">
          <LockKeyhole size={24} />
        </div>

        <h1>Welcome Back</h1>
        <p className="admin-login-description">
          Sign in to manage your PMV Ghee store.
        </p>

        <form onSubmit={handleLogin}>
          <label>Email Address</label>
          <input
            type="email"
            placeholder="Enter admin email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />

          <label>Password</label>

          <div className="admin-password-field">
            <input
              type={showPassword ? "text" : "password"}
              placeholder="Enter password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />

            <button
              type="button"
              onClick={() => setShowPassword(!showPassword)}
              aria-label="Toggle password visibility"
            >
              {showPassword ? <EyeOff size={19} /> : <Eye size={19} />}
            </button>
          </div>

          {error && (
            <p className="admin-login-error">{error}</p>
          )}

          <button type="submit" className="admin-login-submit">
            Sign In
          </button>
        </form>

        <p className="admin-login-footer">
          PMV Ghee · Administration Portal
        </p>
      </div>
    </main>
  );
}

export default AdminLogin;
