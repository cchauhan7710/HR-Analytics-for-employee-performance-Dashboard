import './Auth.css';
import React, { useState } from "react";
import { Link, useNavigate } from "react-router";
import { User, Mail, Shield, Lock, ArrowRight, AlertCircle, Eye, EyeOff } from "lucide-react";
import { useAuth } from "../Hook/useAuth";

const Register = () => {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [role, setRole] = useState("admin");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");

  const navigate = useNavigate();
  const { loading, handleRegister } = useAuth();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    if (!role) {
      setError("Please select an authorized system role.");
      return;
    }

    try {
      await handleRegister({ name, email, role, password });
      navigate("/login", {
        state: {
          registeredMessage: "Account created successfully! Please sign in with your credentials.",
          email,
        },
      });
    } catch (err) {
      setError(
        err.response?.data?.message ||
          "Registration failed. The corporate email may already be in use."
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
          <div className="mb-5">
            <h1 id="auth-title" className="auth-title">Create an account</h1>
            <p className="text-sm auth-muted mt-0.5">
              Enter your work details to set up your account.
            </p>
          </div>

          {error && (
            <div
              role="alert"
              className="mb-4 p-3 rounded-xl bg-rose-100 border border-rose-200 text-rose-900 text-xs flex items-center gap-2.5 animate-in fade-in duration-200"
            >
              <AlertCircle className="w-4 h-4 text-rose-700 shrink-0" />
              <span>{error}</span>
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-3.5">
            <div>
              <label
                htmlFor="name"
                className="block text-sm font-semibold mb-1"
              >
                Full name
              </label>
              <div className="relative">
                <span className="absolute inset-y-0 left-0 flex items-center pl-3.5 pointer-events-none auth-icon">
                  <User className="w-4 h-4" />
                </span>
                <input
                  type="text"
                  id="name"
                  name="name"
                  placeholder="e.g. Sarah Jenkins"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full pl-10 pr-4 min-h-11 py-2.5 auth-field"
                />
              </div>
            </div>

            <div>
              <label
                htmlFor="email"
                className="block text-sm font-semibold mb-1"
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
                  placeholder="s.jenkins@company.com"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full pl-10 pr-4 min-h-11 py-2.5 auth-field"
                />
              </div>
            </div>

            <div>
              <label
                htmlFor="role"
                className="block text-sm font-semibold mb-1"
              >
                Role
              </label>
              <div className="relative">
                <span className="absolute inset-y-0 left-0 flex items-center pl-3.5 pointer-events-none auth-icon">
                  <Shield className="w-4 h-4" />
                </span>
                <select
                  id="role"
                  name="role"
                  value={role}
                  onChange={(e) => setRole(e.target.value)}
                  className="w-full pl-10 pr-4 min-h-11 py-2.5 auth-field cursor-pointer"
                >
                  <option value="admin" className="auth-option">Administrator (Full Access)</option>
                  <option value="hr_manager" className="auth-option">HR Manager (Appraisals & Operations)</option>
                  <option value="viewer" className="auth-option">Viewer (Audit Read-Only)</option>
                </select>
              </div>
              <p className="text-xs auth-muted mt-1.5 pl-1">
                {role === "admin" && "Full access — manage employees, reviews, tasks & all data."}
                {role === "hr_manager" && "Can add & edit performance reviews, attendance & tasks."}
                {role === "viewer" && "Read-only — can view dashboards but cannot modify data."}
              </p>
            </div>

            <div>
              <label
                htmlFor="password"
                className="block text-sm font-semibold mb-1"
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
                  placeholder="Min 6 characters"
                  required
                  minLength={6}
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
              <span>{loading ? "Creating account..." : "Create account"}</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </form>

          <div className="mt-5 pt-4 border-t auth-divider text-center">
            <p className="text-sm auth-muted">
              Already have an account?{" "}
              <Link
                to="/login"
                className="auth-link ml-1"
              >
                Sign in
              </Link>
            </p>
          </div>
        </section>
      </div>
    </main>
  );
};

export default Register;
