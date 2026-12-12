
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useLanguage } from "./language/LanguageContext";
import "./Auth.css";

export default function Login() {
  const navigate = useNavigate();
  const { t } = useLanguage();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [showPassword, setShowPassword] = useState(false);

  function handleLogin(e) {
    e.preventDefault();
    setError("");

    try {
      const user = JSON.parse(
        localStorage.getItem("policyPilotUser") || "null"
      );

      if (
        user &&
        user.email.toLowerCase() === email.trim().toLowerCase() &&
        user.password === password
      ) {
        localStorage.setItem(
          "policyPilotSession",
          JSON.stringify({
            name: user.name,
            email: user.email
          })
        );

        navigate("/overview");
      } else {
        setError("Invalid email or password. Please register first.");
      }
    } catch {
      setError("Unable to read account details. Please register again.");
    }
  }

  return (
    <div className="auth-page">
      <div className="auth-card">
        <div className="auth-logo">PolicyPilot AI</div>

        <p className="auth-subtitle">
          {t("Your Government Scheme Assistant")}
        </p>

        <h2>{t("Welcome Back!")}</h2>

        <p className="auth-description">
          {t("Login to continue to your account.")}
        </p>

        <form onSubmit={handleLogin}>
          <label>{t("Email Address")}</label>
          <input
            type="email"
            placeholder={t("Enter your email")}
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />

          <label>{t("Password")}</label>

          <div className="password-field">
            <input
              type={showPassword ? "text" : "password"}
              placeholder={t("Enter your password")}
              value={password}
              onChange={(e) => setPassword(e.target.value)}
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

          {error && <p className="auth-error">{t(error)}</p>}

          <button type="submit" className="auth-button">
            {t("Login")}
          </button>
        </form>

        <p className="auth-footer">
          {t("Don't have an account?")}{" "}
          <Link to="/register">{t("Register")}</Link>
        </p>
      </div>
    </div>
  );
}
