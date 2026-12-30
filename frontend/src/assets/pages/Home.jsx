
import React from "react";
import "../../index.css";

function Home() {
  return (
    <div className="website">

      <nav className="navbar">
        <h2>♻ ECOTECH</h2>

        <div className="nav-links">
          <a href="#home">Home</a>
          <a href="#features">Features</a>
          <a href="#contact">Contact</a>
        </div>

        <div>
          <a href="/login">
            <button className="login">Login</button>
          </a>

          <a href="/register">
            <button className="register">Register</button>
          </a>
        </div>
      </nav>

      <section className="hero" id="home">
        <div className="hero-content">
          <span className="tag">
            SMART E-WASTE MANAGEMENT
          </span>

          <h1>
            Give Electronic Waste
            <span>A Second Life.</span>
          </h1>

          <p>
            Identify, analyze and recover valuable
            electronic components using intelligent
            technology.
          </p>

          <a href="/login">
            <button className="primary">
              Get Started →
            </button>
          </a>
        </div>

        <div className="hero-image">
          <div className="image-card">
            <h1>♻</h1>
            <h3>Smart Recovery System</h3>
            <p>Identify • Analyze • Recover</p>
          </div>
        </div>
      </section>

      <section className="features" id="features">
        <div className="section-heading">
          <span>OUR TECHNOLOGY</span>
          <h2>Intelligent Recovery Features</h2>
        </div>

        <div className="feature-grid">
          {[
            ["AI Detection", "Identify electronic components."],
            ["Component Analysis", "Analyze reusable components."],
            ["Easy Upload", "Upload electronic waste images."],
            ["Smart Recovery", "Manage recovered components."],
            ["Analytics", "Track recovery statistics."],
            ["Green Impact", "Support sustainable recycling."]
          ].map((item, index) => (
            <div className="feature-card" key={index}>
              <h3>{item[0]}</h3>
              <p>{item[1]}</p>
            </div>
          ))}
        </div>
      </section>

      <footer id="contact">
        <h2>ECOTECH</h2>
        <p>Intelligent E-Waste Component Recovery Platform</p>
      </footer>

    </div>
  );
}

export default Home;
