
import React, { useState } from "react";
import { Link } from "react-router-dom";
import {
  Recycle,
  LayoutDashboard,
  Upload,
  Cpu,
  Package,
  Leaf,
  Settings,
  Bell,
  TreePine,
  Droplets,
  Zap,
  Globe,
  TrendingUp,
} from "lucide-react";

function EnvironmentalImpact() {
  const [waste, setWaste] = useState("25");

  const wasteAmount = Math.max(0, Number(waste) || 0);

  const co2 = wasteAmount * 2.5;
  const water = wasteAmount * 15;
  const energy = wasteAmount * 8;
  const trees = wasteAmount * 0.04;

  const styles = {
    app: {
      minHeight: "100vh",
      display: "flex",
      background: "#061b16",
      color: "#f1f7f3",
      fontFamily: "Arial, sans-serif",
    },
    sidebar: {
      width: "274px",
      minWidth: "274px",
      background: "#0e2c23",
      minHeight: "100vh",
      padding: "25px 20px",
      boxSizing: "border-box",
    },
    logo: {
      display: "flex",
      alignItems: "center",
      gap: "12px",
      color: "#42dc85",
      fontSize: "24px",
      fontWeight: "bold",
      marginBottom: "55px",
    },
    menuTitle: {
      color: "#829f91",
      fontSize: "13px",
      marginBottom: "20px",
    },
    navItem: {
      display: "flex",
      alignItems: "center",
      gap: "15px",
      padding: "15px",
      marginBottom: "10px",
      borderRadius: "12px",
      color: "#c0d4c9",
      textDecoration: "none",
      fontSize: "16px",
      cursor: "pointer",
      transition: "0.2s",
    },
    activeNav: {
      background: "#194b37",
      color: "#42dc85",
    },
    main: {
      flex: 1,
      minWidth: 0,
      padding: "27px 34px",
    },
    topbar: {
      display: "flex",
      justifyContent: "space-between",
      alignItems: "center",
      marginBottom: "35px",
      gap: "15px",
    },
    subtitle: {
      color: "#9bb8aa",
      marginTop: "5px",
      fontSize: "15px",
    },
    user: {
      display: "flex",
      alignItems: "center",
      gap: "15px",
    },
    avatar: {
      width: "42px",
      height: "42px",
      borderRadius: "50%",
      background: "#20c66b",
      color: "#06331e",
      display: "grid",
      placeItems: "center",
      fontWeight: "bold",
    },
    hero: {
      background: "linear-gradient(110deg, #125b34, #17643a)",
      borderRadius: "18px",
      padding: "32px 38px",
      marginBottom: "32px",
      display: "flex",
      justifyContent: "space-between",
      alignItems: "center",
      gap: "20px",
    },
    heroLabel: {
      color: "#b4f2cd",
      fontSize: "15px",
      letterSpacing: "1px",
    },
    heroTitle: {
      fontSize: "30px",
      margin: "10px 0",
    },
    heroText: {
      color: "#e1f4e8",
      fontSize: "15px",
      lineHeight: 1.6,
    },
    sectionTitle: {
      fontSize: "21px",
      marginBottom: "20px",
    },
    grid: {
      display: "grid",
      gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))",
      gap: "18px",
      marginBottom: "30px",
    },
    card: {
      background: "#102f25",
      border: "1px solid #214a39",
      borderRadius: "15px",
      padding: "23px",
    },
    icon: {
      color: "#42dc85",
      marginBottom: "12px",
    },
    label: {
      color: "#a0bcae",
      fontSize: "14px",
    },
    number: {
      fontSize: "29px",
      fontWeight: "bold",
      margin: "8px 0",
    },
    muted: {
      color: "#9bb8aa",
      fontSize: "13px",
    },
    panel: {
      background: "#102f25",
      border: "1px solid #214a39",
      borderRadius: "15px",
      padding: "25px",
      marginBottom: "25px",
    },
    input: {
      width: "100%",
      maxWidth: "320px",
      padding: "13px",
      background: "#081f18",
      color: "#f1f7f3",
      border: "1px solid #28513e",
      borderRadius: "8px",
      boxSizing: "border-box",
      marginTop: "10px",
    },
    impactRow: {
      display: "flex",
      alignItems: "center",
      gap: "15px",
      marginTop: "22px",
    },
    impactIcon: {
      background: "#194b37",
      color: "#42dc85",
      padding: "13px",
      borderRadius: "12px",
    },
  };

  const menuItems = [
    { label: "Dashboard", path: "/dashboard", icon: LayoutDashboard },
    { label: "Upload E-Waste", path: "/upload", icon: Upload },
    { label: "AI Detection", path: "/detection", icon: Cpu },
    { label: "Recovery", path: "/recovery", icon: Package },
    { label: "Environmental Impact", path: "/environmental-impact", icon: Leaf },
    { label: "Settings", path: "/settings", icon: Settings },
  ];

  return (
    <div style={styles.app}>
      <aside style={styles.sidebar}>
        <div style={styles.logo}>
          <Recycle size={31} />
          EcoRecover
        </div>

        <p style={styles.menuTitle}>MAIN MENU</p>

        {menuItems.map((item) => {
          const Icon = item.icon;
          const isActive = item.path === "/environmental-impact";

          return (
            <Link
              key={item.path}
              to={item.path}
              style={{
                ...styles.navItem,
                ...(isActive ? styles.activeNav : {}),
              }}
            >
              <Icon size={20} />
              <span>{item.label}</span>
            </Link>
          );
        })}
      </aside>

      <main style={styles.main}>
        <header style={styles.topbar}>
          <div>
            <h1 style={{ fontSize: "30px", margin: 0 }}>
              Environmental Impact
            </h1>
            <p style={styles.subtitle}>
              Understand the environmental benefits of e-waste recovery.
            </p>
          </div>

          <div style={styles.user}>
            <Bell size={22} />
            <div style={styles.avatar}>U</div>
            <span>User</span>
          </div>
        </header>

        <section style={styles.hero}>
          <div>
            <div style={styles.heroLabel}>SUSTAINABILITY REPORT</div>
            <h1 style={styles.heroTitle}>
              Small Actions. Greener Future.
            </h1>
            <p style={styles.heroText}>
              Recover valuable electronic components and help reduce
              unnecessary electronic waste.
            </p>
          </div>
          <TreePine size={90} color="#7af0ac" />
        </section>

        <h2 style={styles.sectionTitle}>Environmental Benefits</h2>

        <section style={styles.grid}>
          <div style={styles.card}>
            <Leaf size={29} style={styles.icon} />
            <div style={styles.label}>Estimated CO₂ Avoided</div>
            <div style={styles.number}>{co2.toFixed(1)} kg</div>
            <div style={styles.muted}>Illustrative estimate</div>
          </div>

          <div style={styles.card}>
            <Droplets size={29} style={styles.icon} />
            <div style={styles.label}>Estimated Water Saved</div>
            <div style={styles.number}>{water.toFixed(0)} L</div>
            <div style={styles.muted}>Illustrative estimate</div>
          </div>

          <div style={styles.card}>
            <Zap size={29} style={styles.icon} />
            <div style={styles.label}>Estimated Energy Saved</div>
            <div style={styles.number}>{energy.toFixed(0)} kWh</div>
            <div style={styles.muted}>Illustrative estimate</div>
          </div>

          <div style={styles.card}>
            <TreePine size={29} style={styles.icon} />
            <div style={styles.label}>Tree Equivalent</div>
            <div style={styles.number}>{trees.toFixed(2)}</div>
            <div style={styles.muted}>Illustrative comparison</div>
          </div>
        </section>

        <section style={styles.panel}>
          <h2 style={{ marginTop: 0 }}>
            <TrendingUp
              size={22}
              color="#42dc85"
              style={{ verticalAlign: "middle" }}
            />{" "}
            Calculate Environmental Impact
          </h2>

          <p style={styles.muted}>
            Enter the estimated weight of electronic waste recovered.
          </p>

          <label style={{ display: "block", marginTop: "20px" }}>
            Recovered E-Waste Weight (kg)
          </label>

          <input
            type="number"
            min="0"
            step="0.1"
            value={waste}
            onChange={(e) => setWaste(e.target.value)}
            style={styles.input}
          />

          <p style={{ ...styles.muted, marginTop: "18px" }}>
            Results update automatically when you change the weight.
          </p>
        </section>

        <section style={styles.panel}>
          <h2 style={{ marginTop: 0 }}>Why E-Waste Recovery Matters</h2>

          <div style={styles.impactRow}>
            <div style={styles.impactIcon}><Recycle size={25} /></div>
            <div>
              <strong>Reduce Electronic Waste</strong>
              <p style={styles.muted}>
                Keep usable electronic components out of disposal streams.
              </p>
            </div>
          </div>

          <div style={styles.impactRow}>
            <div style={styles.impactIcon}><Package size={25} /></div>
            <div>
              <strong>Recover Valuable Materials</strong>
              <p style={styles.muted}>
                Identify components that can be reused or recycled.
              </p>
            </div>
          </div>

          <div style={styles.impactRow}>
            <div style={styles.impactIcon}><Globe size={25} /></div>
            <div>
              <strong>Support a Circular Economy</strong>
              <p style={styles.muted}>
                Extend product life and encourage responsible resource use.
              </p>
            </div>
          </div>
        </section>

        <p style={styles.muted}>
          Note: Environmental figures are illustrative estimates using
          example multipliers. They are not verified measurements or
          scientific impact assessments.
        </p>
      </main>
    </div>
  );
}

export default EnvironmentalImpact;
