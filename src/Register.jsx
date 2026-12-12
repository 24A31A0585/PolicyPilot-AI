
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useLanguage } from "./language/LanguageContext";
import "./Auth.css";

export default function Register() {
  const navigate = useNavigate();
  const { t } = useLanguage();

  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
    confirmPassword: ""
  });

  const [error, setError] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  function handleChange(e) {
    setForm({
      ...form,
      [e.target.name]: e.target.value
    });
  }

  function handleRegister(e) {
    e.preventDefault();
    setError("");

    if (form.password.length < 8) {
      setError("Password must contain at least 8 characters.");
      return;
    }

    if (form.password !== form.confirmPassword) {
      setError("Passwords do not match.");
      return;
    }

    const existingUser = JSON.parse(
      localStorage.getItem("policyPilotUser") || "null"
    );

    if (
      existingUser &&
      existingUser.email.toLowerCase() ===
        form.email.trim().toLowerCase()
    ) {
      setError("Account already exists. Please login.");
      return;
    }

    const newUser = {
      name: form.name.trim(),
      email: form.email.trim().toLowerCase(),
      password: form.password
    };

    localStorage.setItem(
      "policyPilotUser",
      JSON.stringify(newUser)
    );

    localStorage.removeItem("policyPilotSession");

    alert(t("Registration successful! Please login."));
    navigate("/login");
  }

  return (
    <div className="auth-page">
      <div className="auth-card">
        <div className="auth-logo">PolicyPilot AI</div>

        <p className="auth-subtitle">
          {t("Your Government Scheme Assistant")}
        </p>

        <h2>{t("Create Account")}</h2>

        <p className="auth-description">
          {t("Register to discover government schemes.")}
        </p>

        <form onSubmit={handleRegister}>
          <label>{t("Full Name")}</label>
          <input
            name="name"
            placeholder={t("Enter your full name")}
            value={form.name}
            onChange={handleChange}
            required
          />

          <label>{t("Email Address")}</label>
          <input
            type="email"
            name="email"
            placeholder={t("Enter your email")}
            value={form.email}
            onChange={handleChange}
            required
          />

          <label>{t("Password")}</label>
          <div className="password-field">
            <input
              type={showPassword ? "text" : "password"}
              name="password"
              placeholder={t("Create a password")}
              value={form.password}
              onChange={handleChange}
              minLength={8}
              required
            />

            <button
              type="button"
              className="password-toggle"
              onClick={() => setShowPassword(!showPassword)}
              aria-label={t(showPassword ? "Hide password" : "Show password")}
            >
              {showPassword ? "◉" : "◎"}
            </button>
          </div>

          <label>{t("Confirm Password")}</label>
          <div className="password-field">
            <input
              type={showConfirmPassword ? "text" : "password"}
              name="confirmPassword"
              placeholder={t("Confirm your password")}
              value={form.confirmPassword}
              onChange={handleChange}
              minLength={8}
              required
            />

            <button
              type="button"
              className="password-toggle"
              onClick={() =>
                setShowConfirmPassword(!showConfirmPassword)
              }
              aria-label={t(showConfirmPassword ? "Hide password" : "Show password")}
            >
              {showConfirmPassword ? "◉" : "◎"}
            </button>
          </div>

          {error && <p className="auth-error">{t(error)}</p>}

          <button type="submit" className="auth-button">
            {t("Create Account")}
          </button>
        </form>

        <p className="auth-footer">
          {t("Already have an account?")}{" "}
          <Link to="/login">{t("Login")}</Link>
        </p>
      </div>
    </div>
  );
}
