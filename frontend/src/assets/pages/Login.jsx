
import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Recycle, Eye, EyeOff, Mail, Lock } from "lucide-react";

function Login() {
  const [showPassword, setShowPassword] = useState(false);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const navigate = useNavigate();

  const handleLogin = (e) => {
    e.preventDefault();

    if (email.trim() !== "" && password.trim() !== "") {
      navigate("/dashboard");
    }
  };

  return (
    <div style={styles.page}>
      <div style={styles.card}>

        <div style={styles.logo}>
          <Recycle size={35} />
          <h2>EcoRecover</h2>
        </div>

        <h1>Welcome Back!</h1>
        <p style={styles.subtitle}>
          Login to your EcoRecover account.
        </p>

        <form onSubmit={handleLogin}>

          <label>Email Address</label>

          <div style={styles.inputBox}>
            <Mail size={19} />

            <input
              type="email"
              placeholder="Enter your email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              style={styles.input}
            />
          </div>

          <label>Password</label>

          <div style={styles.inputBox}>
            <Lock size={19} />

            <input
              type={showPassword ? "text" : "password"}
              placeholder="Enter your password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
              style={styles.input}
            />

            <span
              onClick={() => setShowPassword(!showPassword)}
              style={{ cursor: "pointer" }}
            >
              {showPassword ? <EyeOff size={19} /> : <Eye size={19} />}
            </span>
          </div>

          <button type="submit" style={styles.button}>
            Login
          </button>

        </form>

        <p style={styles.bottomText}>
          Don't have an account?{" "}
          <Link to="/register">Register</Link>
        </p>

        <Link to="/" style={styles.homeLink}>
          Back to Home
        </Link>

      </div>
    </div>
  );
}

const styles = {
  page: {
    minHeight: "100vh",
    background: "#071b16",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    padding: "20px",
    fontFamily: "Arial, sans-serif"
  },

  card: {
    background: "#102a21",
    color: "white",
    padding: "40px",
    borderRadius: "18px",
    width: "100%",
    maxWidth: "420px",
    boxSizing: "border-box",
    boxShadow: "0 10px 40px #0005"
  },

  logo: {
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    gap: "10px",
    color: "#4ade80"
  },

  subtitle: {
    color: "#a7b9ae",
    marginBottom: "30px"
  },

  inputBox: {
    display: "flex",
    alignItems: "center",
    gap: "10px",
    background: "#1b3b2d",
    padding: "13px",
    borderRadius: "8px",
    margin: "10px 0 22px"
  },

  input: {
    flex: 1,
    minWidth: 0,
    background: "transparent",
    border: "none",
    outline: "none",
    color: "white",
    fontSize: "15px"
  },

  button: {
    width: "100%",
    padding: "14px",
    background: "#22c55e",
    color: "#071b16",
    border: "none",
    borderRadius: "8px",
    fontWeight: "bold",
    cursor: "pointer",
    marginTop: "10px"
  },

  bottomText: {
    textAlign: "center",
    marginTop: "25px"
  },

  homeLink: {
    display: "block",
    textAlign: "center",
    color: "#4ade80",
    marginTop: "15px"
  }
};

export default Login;
