
import { useState } from "react";
import {
  Link,
  useNavigate,
  useLocation,
} from "react-router-dom";
import { Eye, EyeOff } from "lucide-react";

import { useAuth } from "../context/useAuth.jsx";
import "../styles/Auth.css";

function Login() {
  const navigate = useNavigate();
  const location = useLocation();

  const { login } = useAuth();

  const [identifier, setIdentifier] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [rememberMe, setRememberMe] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    setError("");

    if (!identifier.trim() || !password) {
      setError(
        "Please enter your email/mobile number and password."
      );
      return;
    }

    try {
      login(identifier.trim(), rememberMe);

      // Return to checkout if login started from checkout.
      // Otherwise, redirect to the account page.
      navigate(location.state?.from || "/account", {
        replace: true,
      });
    } catch (err) {
      setError(err.message);
    }
  };

  return (
    <main className="auth-page">
      <div className="auth-container">

        {/* Image Panel */}
        <section className="auth-image-panel">
          <div className="auth-image-overlay">
            <p className="auth-image-tagline">
              PATEL MOHANLAL VIRCHAND & SONS
            </p>

            <h1>
              Taste the <span>Tradition.</span>
            </h1>

            <p>
              Bringing the goodness of traditional ghee to your home
              since 1916.
            </p>
          </div>
        </section>

        {/* Login Form */}
        <section className="auth-form-panel">
          <div className="auth-form-content">

            <Link to="/" className="auth-back-link">
              ← Back to Home
            </Link>

            <div className="auth-heading">
              <p className="auth-eyebrow">
                WELCOME BACK
              </p>

              <h2>Login to Your Account</h2>

              <p>
                Enter your details to access your PMV account.
              </p>
            </div>

            <form onSubmit={handleSubmit}>

              {/* Email or Mobile */}
              <div className="auth-field">
                <label htmlFor="identifier">
                  Email or Mobile Number
                </label>

                <input
                  id="identifier"
                  type="text"
                  placeholder="Enter email or mobile number"
                  value={identifier}
                  onChange={(e) =>
                    setIdentifier(e.target.value)
                  }
                  required
                />
              </div>

              {/* Password */}
              <div className="auth-field">
                <label htmlFor="password">
                  Password
                </label>

                <div className="auth-password-wrapper">
                  <input
                    id="password"
                    type={showPassword ? "text" : "password"}
                    placeholder="Enter your password"
                    value={password}
                    onChange={(e) =>
                      setPassword(e.target.value)
                    }
                    required
                  />

                  <button
                    type="button"
                    className="auth-password-toggle"
                    onClick={() =>
                      setShowPassword(!showPassword)
                    }
                    aria-label="Toggle password visibility"
                  >
                    {showPassword ? <EyeOff /> : <Eye />}
                  </button>
                </div>
              </div>

              {/* Error Message */}
              {error && (
                <p className="auth-error">
                  {error}
                </p>
              )}

              {/* Remember Me and Forgot Password */}
              <div className="auth-form-options">
                <label className="auth-checkbox">
                  <input
                    type="checkbox"
                    checked={rememberMe}
                    onChange={(e) =>
                      setRememberMe(e.target.checked)
                    }
                  />

                  Remember me
                </label>

                <button
                  type="button"
                  className="auth-text-button"
                  onClick={() =>
                    setError(
                      "Password recovery will be available later."
                    )
                  }
                >
                  Forgot Password?
                </button>
              </div>

              {/* Login Button */}
              <button
                type="submit"
                className="auth-submit-btn"
              >
                Login
              </button>

            </form>

            <p className="auth-switch-text">
              Don't have an account?{" "}
              <Link to="/signup">Sign Up</Link>
            </p>

            <p className="auth-bottom-note">
              PURE TRADITION. PURE QUALITY.
            </p>

          </div>
        </section>

      </div>
    </main>
  );
}

export default Login;
