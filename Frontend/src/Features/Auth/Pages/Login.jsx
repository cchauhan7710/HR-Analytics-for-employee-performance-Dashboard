import './Auth.css';
import React, { useState } from "react";
import { Link, useNavigate, useLocation } from "react-router";
import { Mail, Lock, ArrowRight, AlertCircle, CheckCircle2, Eye, EyeOff } from "lucide-react";
import { useAuth } from "../Hook/useAuth.js";

const Login = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const { loading, handleLogin } = useAuth();

  const [email, setEmail] = useState(location.state?.email || "");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");
  const [successMessage, setSuccessMessage] = useState(location.state?.registeredMessage || "");

  // Quick-fill demo credentials
  const fillDemo = () => {
    setEmail("rahulchauhaninbox@gmail.com");
    setPassword("123456789");
    setError("");
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setSuccessMessage("");
    try {
      await handleLogin({ email, password });
      const destination = location.state?.from?.pathname || "/";
      navigate(destination, { replace: true });
    } catch (err) {
      setError(
        err.response?.data?.message ||
          "Unable to log in. Please check your credentials or register an account."
      );
    }
  };

  return (
    <main className="auth-page">
      <div className="auth-layout">
        <header className="auth-brand">
          <span className="auth-mark"><img src="/premium-logo.png" alt="" /></span>
          <p className="auth-wordmark">HR Pulse</p>
          <p className="auth-tagline">Workforce &amp; performance analytics</p>
        </header>
        <section className="auth-panel" aria-labelledby="auth-title">
          <div className="mb-6">
            <h1 id="auth-title" className="auth-title">Sign in</h1>
            <p className="text-sm auth-muted mt-1">
              Use your work email to access the dashboard.
            </p>
          </div>

          {/* Success notice after registration */}
          {successMessage && (
            <div
              role="status"
              className="mb-5 p-3 rounded-xl bg-emerald-100 border border-emerald-200 text-emerald-900 text-xs flex items-center gap-2.5 animate-in fade-in duration-200"
            >
              <CheckCircle2 className="w-4 h-4 text-emerald-700 shrink-0" />
              <span>{successMessage}</span>
            </div>
          )}

          {/* Error notice */}
          {error && (
            <div
              role="alert"
              className="mb-5 p-3 rounded-xl bg-rose-100 border border-rose-200 text-rose-900 text-xs flex items-center gap-2.5 animate-in fade-in duration-200"
            >
              <AlertCircle className="w-4 h-4 text-rose-700 shrink-0" />
              <span>{error}</span>
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label
                htmlFor="email"
                className="block text-sm font-semibold mb-1.5"
              >
                Work email
              </label>
              <div className="relative">
                <span className="absolute inset-y-0 left-0 flex items-center pl-3.5 pointer-events-none auth-icon">
                  <Mail className="w-4 h-4" />
                </span>
                <input
                  type="email"
                  id="email"
                  name="email"
                  placeholder="admin@company.com"
                  autoComplete="username"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full pl-10 pr-4 min-h-11 py-2.5 auth-field"
                />
              </div>
            </div>

            <div>
              <label
                htmlFor="password"
                className="block text-sm font-semibold mb-1.5"
              >
                Password
              </label>
              <div className="relative">
                <span className="absolute inset-y-0 left-0 flex items-center pl-3.5 pointer-events-none auth-icon">
                  <Lock className="w-4 h-4" />
                </span>
                <input
                  type={showPassword ? "text" : "password"}
                  id="password"
                  name="password"
                  placeholder="••••••••••••"
                  autoComplete="current-password"
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full pl-10 pr-12 min-h-11 py-2.5 auth-field"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute inset-y-0 right-0 flex items-center justify-center w-11 rounded-r-xl auth-icon cursor-pointer"
                  aria-label={showPassword ? "Hide password" : "Show password"}
                >
                  {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="auth-submit mt-2"
            >
              <span>{loading ? "Authenticating..." : "Sign in"}</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </form>

          <div className="mt-6 pt-5 border-t auth-divider text-center">
            <p className="text-sm auth-muted">
              Don&apos;t have an account?{" "}
              <Link
                to="/register"
                className="auth-link ml-1"
              >
                Create an account
              </Link>
            </p>
          </div>
          <button type="button" onClick={fillDemo} className="auth-demo">
            Fill in demo credentials
          </button>
        </section>
      </div>
    </main>
  );
};

export default Login;
