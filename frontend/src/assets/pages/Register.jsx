import "./Auth.css";
import React, { useState } from "react";
import { Link } from "react-router-dom";
import { Recycle, User, Mail, Lock } from "lucide-react";

function Register() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleRegister = (e) => {
    e.preventDefault();
    alert("Registration interface working! Backend will be connected later.");
  };

  return (
    <div className="register-page">
      <div className="register-card">

        <div className="register-logo">
          <Recycle size={35} />
          <h2>ECOTECH</h2>
        </div>

        <span className="welcome">JOIN OUR ECOSYSTEM</span>
        <h1>Create Account</h1>

        <p>Start your intelligent e-waste recovery journey.</p>

        <form onSubmit={handleRegister}>
          <label>Full Name</label>
          <div className="input-wrapper">
            <User size={18} />
            <input
              placeholder="Enter your full name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              required
            />
          </div>

          <label>Email Address</label>
          <div className="input-wrapper">
            <Mail size={18} />
            <input
              type="email"
              placeholder="Enter your email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </div>

          <label>Password</label>
          <div className="input-wrapper">
            <Lock size={18} />
            <input
              type="password"
              placeholder="Create a password"
              minLength="8"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
          </div>

          <button className="signin-button" type="submit">
            Create Account
          </button>
        </form>

        <div className="signup-text">
          Already registered?
          <Link to="/login"> Sign In</Link>
        </div>

      </div>
    </div>
  );
}

export default Register;
