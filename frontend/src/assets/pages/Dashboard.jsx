
import React from "react";
import {
  Recycle,
  LayoutDashboard,
  Upload,
  Cpu,
  Package,
  Leaf,
  Settings as SettingsIcon,
  LogOut,
  Bell,
  ArrowUpRight,
  Activity,
  UserCircle,
} from "lucide-react";

import { NavLink, Link } from "react-router-dom";

function Dashboard() {
  const menuItems = [
    { label: "Dashboard", path: "/dashboard", icon: LayoutDashboard },
    { label: "Upload E-Waste", path: "/upload", icon: Upload },
    { label: "AI Detection", path: "/detection", icon: Cpu },
    { label: "Recovery", path: "/recovery", icon: Package },
    {
      label: "Environmental Impact",
      path: "/environmental-impact",
      icon: Leaf,
    },
    { label: "Settings", path: "/settings", icon: SettingsIcon },
    { label: "My Profile", path: "/profile", icon: UserCircle },
  ];

  const quickActions = [
    { label: "Upload E-Waste", path: "/upload", icon: Upload },
    { label: "Detect Components", path: "/detection", icon: Cpu },
    { label: "View Recovery", path: "/recovery", icon: Package },
  ];

  return (
    <div style={styles.container}>

      {/* SIDEBAR */}
      <aside style={styles.sidebar}>
        <div style={styles.logo}>
          <Recycle size={30} />
          <span>EcoRecover</span>
        </div>

        <p style={styles.menuTitle}>MAIN MENU</p>

        {menuItems.map((item) => {
          const Icon = item.icon;

          return (
            <NavLink
              key={item.path}
              to={item.path}
              end={item.path === "/dashboard"}
              style={({ isActive }) => ({
                ...styles.menuItem,
                ...(isActive ? styles.activeMenu : {}),
              })}
            >
              <Icon size={19} style={{ pointerEvents: "none" }} />
              <span>{item.label}</span>
            </NavLink>
          );
        })}

        <div style={styles.sidebarBottom}>
          <Link to="/" style={styles.logout}>
            <LogOut size={19} />
            <span>Back to Home</span>
          </Link>
        </div>
      </aside>

      {/* MAIN CONTENT */}
      <main style={styles.main}>
        <header style={styles.topbar}>
          <div>
            <h2 style={styles.pageTitle}>Dashboard</h2>
            <p style={styles.muted}>
              Welcome to your EcoRecover workspace!
            </p>
          </div>

          <Link to="/profile" style={styles.profileLink}>
            <Bell size={21} />
            <div style={styles.avatar}>U</div>
            <span>User</span>
          </Link>
        </header>

        {/* WELCOME */}
        <section style={styles.welcome}>
          <div>
            <p style={{ color: "#a7f3d0" }}>
              WELCOME TO ECO RECOVER
            </p>

            <h1>Make Every Component Count.</h1>

            <p>
              Manage electronic waste, identify valuable components,
              and contribute to a sustainable future.
            </p>

            <Link to="/upload" style={styles.uploadButton}>
              <Upload size={18} />
              Upload E-Waste
            </Link>
          </div>

          <Recycle size={100} color="#86efac" strokeWidth={1.2} />
        </section>

        {/* STATISTICS */}
        <h2 style={styles.sectionTitle}>Platform Overview</h2>

        <section style={styles.statsGrid}>
          <StatCard
            icon={<Upload size={25} />}
            title="Total Uploads"
            value="0"
            description="Electronic waste images"
          />

          <StatCard
            icon={<Cpu size={25} />}
            title="Components Detected"
            value="0"
            description="AI identified components"
          />

          <StatCard
            icon={<Package size={25} />}
            title="Recovered Components"
            value="0"
            description="Reusable components"
          />

          <StatCard
            icon={<Leaf size={25} />}
            title="Waste Recovered"
            value="0 kg"
            description="Total recovered waste"
          />
        </section>

        {/* QUICK ACTIONS AND ACTIVITY */}
        <section style={styles.bottomGrid}>
          <div style={styles.panel}>
            <h3>Quick Actions</h3>

            <p style={styles.muted}>
              Start managing your electronic waste.
            </p>

            <div style={styles.actionList}>
              {quickActions.map((action) => {
                const Icon = action.icon;

                return (
                  <Link
                    key={action.path}
                    to={action.path}
                    style={styles.actionItem}
                  >
                    <Icon size={21} />
                    <span>{action.label}</span>
                    <ArrowUpRight
                      size={18}
                      style={{ marginLeft: "auto" }}
                    />
                  </Link>
                );
              })}
            </div>
          </div>

          <div style={styles.panel}>
            <h3>Recent Activity</h3>

            <p style={styles.muted}>
              Your latest platform activities.
            </p>

            <div style={styles.emptyState}>
              <Activity size={38} color="#4ade80" />
              <h4>No Activities Yet</h4>
              <p>
                Upload your first e-waste image to get started.
              </p>
            </div>
          </div>
        </section>

        <footer style={styles.footer}>
          © 2026 EcoRecover | Intelligent E-Waste Component Recovery Platform
        </footer>
      </main>
    </div>
  );
}

function StatCard({ icon, title, value, description }) {
  return (
    <div style={styles.statCard}>
      <div style={styles.statIcon}>{icon}</div>
      <p style={styles.muted}>{title}</p>
      <h2>{value}</h2>
      <small style={styles.muted}>{description}</small>
    </div>
  );
}

const styles = {
  container: {
    display: "flex",
    minHeight: "100vh",
    width: "100%",
    position: "relative",
    background: "#071b16",
    color: "#f0fdf4",
    fontFamily: "Arial, sans-serif",
  },

  sidebar: {
    position: "relative",
    zIndex: 10,
    width: "245px",
    minWidth: "245px",
    minHeight: "100vh",
    background: "#102a21",
    padding: "25px 18px",
    display: "flex",
    flexDirection: "column",
    flexShrink: 0,
    boxSizing: "border-box",
    pointerEvents: "auto",
  },

  logo: {
    display: "flex",
    alignItems: "center",
    gap: "10px",
    color: "#4ade80",
    fontSize: "22px",
    fontWeight: "bold",
    marginBottom: "45px",
  },

  menuTitle: {
    color: "#829b8c",
    fontSize: "12px",
    marginBottom: "18px",
  },

  menuItem: {
    position: "relative",
    zIndex: 11,
    display: "flex",
    alignItems: "center",
    gap: "13px",
    padding: "14px",
    borderRadius: "9px",
    color: "#b8c9bd",
    marginBottom: "8px",
    textDecoration: "none",
    fontSize: "14px",
    transition: "0.2s",
    cursor: "pointer",
    pointerEvents: "auto",
  },

  activeMenu: {
    background: "#1c4933",
    color: "#4ade80",
  },

  sidebarBottom: {
    marginTop: "auto",
  },

  logout: {
    display: "flex",
    alignItems: "center",
    gap: "12px",
    padding: "14px",
    color: "#fca5a5",
    textDecoration: "none",
    cursor: "pointer",
  },

  main: {
    flex: 1,
    minWidth: 0,
    padding: "30px",
    overflowX: "hidden",
    position: "relative",
    zIndex: 1,
  },

  topbar: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    flexWrap: "wrap",
    gap: "15px",
    marginBottom: "30px",
  },

  pageTitle: {
    margin: 0,
    fontSize: "27px",
  },

  muted: {
    color: "#91a99a",
    fontSize: "14px",
  },

  profileLink: {
    display: "flex",
    alignItems: "center",
    gap: "15px",
    color: "#f0fdf4",
    textDecoration: "none",
    cursor: "pointer",
  },

  avatar: {
    width: "38px",
    height: "38px",
    borderRadius: "50%",
    background: "#22c55e",
    color: "#071b16",
    display: "grid",
    placeItems: "center",
    fontWeight: "bold",
  },

  welcome: {
    background: "linear-gradient(120deg, #14532d, #166534)",
    borderRadius: "17px",
    padding: "35px",
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    gap: "20px",
    flexWrap: "wrap",
    marginBottom: "35px",
  },

  uploadButton: {
    display: "inline-flex",
    alignItems: "center",
    gap: "9px",
    background: "#4ade80",
    color: "#052e16",
    padding: "13px 18px",
    borderRadius: "8px",
    fontWeight: "bold",
    textDecoration: "none",
    marginTop: "15px",
    cursor: "pointer",
  },

  sectionTitle: {
    fontSize: "21px",
    marginBottom: "20px",
  },

  statsGrid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(190px, 1fr))",
    gap: "17px",
    marginBottom: "35px",
  },

  statCard: {
    background: "#102a21",
    border: "1px solid #234b36",
    borderRadius: "13px",
    padding: "22px",
  },

  statIcon: {
    color: "#4ade80",
  },

  bottomGrid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(270px, 1fr))",
    gap: "20px",
  },

  panel: {
    background: "#102a21",
    border: "1px solid #234b36",
    borderRadius: "13px",
    padding: "23px",
  },

  actionList: {
    marginTop: "25px",
  },

  actionItem: {
    display: "flex",
    alignItems: "center",
    gap: "12px",
    padding: "16px 0",
    borderBottom: "1px solid #294837",
    color: "#d1fae5",
    textDecoration: "none",
    cursor: "pointer",
  },

  emptyState: {
    textAlign: "center",
    padding: "35px 10px",
    color: "#b8c9bd",
  },

  footer: {
    textAlign: "center",
    color: "#829b8c",
    fontSize: "12px",
    marginTop: "40px",
  },
};

export default Dashboard;
