
import React, { useState } from "react";
import { Link } from "react-router-dom";
import {
  Recycle,
  LayoutDashboard,
  Upload,
  Cpu,
  Package,
  Leaf,
  Settings as SettingsIcon,
  Bell,
  User,
  Lock,
  ShieldCheck,
  Save,
  Mail,
  Eye,
  EyeOff,
  CheckCircle,
} from "lucide-react";

function Settings() {
  const [profile, setProfile] = useState({
    name: "User",
    email: "user@example.com",
    phone: "",
  });

  const [notifications, setNotifications] = useState({
    uploads: true,
    detection: true,
    recovery: false,
    updates: true,
  });

  const [password, setPassword] = useState({
    current: "",
    newPassword: "",
    confirm: "",
  });

  const [showPassword, setShowPassword] = useState(false);
  const [message, setMessage] = useState("");

  const handleProfileChange = (e) => {
    setProfile({ ...profile, [e.target.name]: e.target.value });
  };

  const handleNotificationChange = (key) => {
    setNotifications({
      ...notifications,
      [key]: !notifications[key],
    });
  };

  const handleSave = (e) => {
    e.preventDefault();

    if (password.newPassword || password.confirm || password.current) {
      if (!password.current || !password.newPassword || !password.confirm) {
        setMessage("Please complete all password fields.");
        return;
      }

      if (password.newPassword !== password.confirm) {
        setMessage("New password and confirmation do not match.");
        return;
      }

      if (password.newPassword.length < 6) {
        setMessage("New password must contain at least 6 characters.");
        return;
      }
    }

    setMessage("Settings saved successfully in this demo!");
    setPassword({ current: "", newPassword: "", confirm: "" });
  };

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
      gap: "15px",
      marginBottom: "35px",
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
      padding: "30px 38px",
      marginBottom: "30px",
      display: "flex",
      justifyContent: "space-between",
      alignItems: "center",
      gap: "20px",
    },
    heroLabel: {
      color: "#b4f2cd",
      fontSize: "14px",
      letterSpacing: "1px",
    },
    heroTitle: {
      fontSize: "29px",
      margin: "9px 0",
    },
    heroText: {
      color: "#e1f4e8",
      fontSize: "15px",
    },
    panel: {
      background: "#102f25",
      border: "1px solid #214a39",
      borderRadius: "15px",
      padding: "25px",
      marginBottom: "22px",
    },
    panelTitle: {
      display: "flex",
      alignItems: "center",
      gap: "10px",
      fontSize: "19px",
      margin: "0 0 8px",
    },
    muted: {
      color: "#9bb8aa",
      fontSize: "13px",
      lineHeight: 1.6,
    },
    label: {
      display: "block",
      color: "#b5cbbf",
      fontSize: "14px",
      marginTop: "18px",
      marginBottom: "8px",
    },
    input: {
      width: "100%",
      padding: "13px",
      background: "#081f18",
      color: "#f1f7f3",
      border: "1px solid #28513e",
      borderRadius: "8px",
      boxSizing: "border-box",
      outline: "none",
      fontSize: "14px",
    },
    twoColumns: {
      display: "grid",
      gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
      gap: "18px",
    },
    notificationRow: {
      display: "flex",
      justifyContent: "space-between",
      alignItems: "center",
      gap: "15px",
      padding: "17px 0",
      borderBottom: "1px solid #214536",
    },
    toggle: {
      width: "19px",
      height: "19px",
      accentColor: "#39d980",
      cursor: "pointer",
    },
    button: {
      background: "#39d980",
      color: "#07351f",
      border: "none",
      padding: "14px 25px",
      borderRadius: "9px",
      fontWeight: "bold",
      cursor: "pointer",
      display: "inline-flex",
      alignItems: "center",
      gap: "9px",
      fontSize: "15px",
    },
    message: {
      color: "#54e69a",
      background: "#123d2b",
      border: "1px solid #286744",
      padding: "13px",
      borderRadius: "8px",
      marginBottom: "20px",
    },
  };

  return (
    <div style={styles.app}>
      <aside style={styles.sidebar}>
        <div style={styles.logo}>
          <Recycle size={31} />
          EcoRecover
        </div>

        <p style={styles.menuTitle}>MAIN MENU</p>

        <Link to="/dashboard" style={styles.navItem}>
          <LayoutDashboard size={20} /> Dashboard
        </Link>

        <Link to="/upload" style={styles.navItem}>
          <Upload size={20} /> Upload E-Waste
        </Link>

        <Link to="/detection" style={styles.navItem}>
          <Cpu size={20} /> AI Detection
        </Link>

        <Link to="/recovery" style={styles.navItem}>
          <Package size={20} /> Recovery
        </Link>

        <Link to="/environmental-impact" style={styles.navItem}>
          <Leaf size={20} /> Environmental Impact
        </Link>

        <Link
          to="/settings"
          style={{ ...styles.navItem, ...styles.activeNav }}
        >
          <SettingsIcon size={20} /> Settings
        </Link>
      </aside>

      <main style={styles.main}>
        <header style={styles.topbar}>
          <div>
            <h1 style={{ fontSize: "30px", margin: 0 }}>Settings</h1>
            <p style={styles.subtitle}>
              Manage your EcoRecover account and preferences.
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
            <div style={styles.heroLabel}>ACCOUNT PREFERENCES</div>
            <h1 style={styles.heroTitle}>Manage Your Workspace.</h1>
            <p style={styles.heroText}>
              Customize your profile, security and notification preferences.
            </p>
          </div>
          <SettingsIcon size={80} color="#7af0ac" />
        </section>

        {message && (
          <div style={styles.message}>
            <CheckCircle size={17} style={{ verticalAlign: "middle" }} />{" "}
            {message}
          </div>
        )}

        <form onSubmit={handleSave}>
          <section style={styles.panel}>
            <h2 style={styles.panelTitle}>
              <User color="#42dc85" size={22} /> Profile Information
            </h2>
            <p style={styles.muted}>
              Update your basic account information.
            </p>

            <div style={styles.twoColumns}>
              <div>
                <label style={styles.label}>Full Name</label>
                <input
                  style={styles.input}
                  name="name"
                  value={profile.name}
                  onChange={handleProfileChange}
                  placeholder="Enter your name"
                  required
                />
              </div>

              <div>
                <label style={styles.label}>Email Address</label>
                <input
                  style={styles.input}
                  type="email"
                  name="email"
                  value={profile.email}
                  onChange={handleProfileChange}
                  placeholder="Enter your email"
                  required
                />
              </div>

              <div>
                <label style={styles.label}>Phone Number</label>
                <input
                  style={styles.input}
                  name="phone"
                  value={profile.phone}
                  onChange={handleProfileChange}
                  placeholder="Enter your phone number"
                />
              </div>
            </div>
          </section>

          <section style={styles.panel}>
            <h2 style={styles.panelTitle}>
              <Bell color="#42dc85" size={22} /> Notification Preferences
            </h2>
            <p style={styles.muted}>
              Choose which platform notifications you want to receive.
            </p>

            {[
              ["uploads", "Upload Notifications", "Updates when an e-waste image is uploaded."],
              ["detection", "AI Detection Updates", "Updates when component detection is completed."],
              ["recovery", "Recovery Notifications", "Updates about component recovery activities."],
              ["updates", "Platform Updates", "Important EcoRecover announcements."],
            ].map(([key, title, description]) => (
              <div style={styles.notificationRow} key={key}>
                <div>
                  <strong>{title}</strong>
                  <p style={styles.muted}>{description}</p>
                </div>

                <input
                  type="checkbox"
                  style={styles.toggle}
                  checked={notifications[key]}
                  onChange={() => handleNotificationChange(key)}
                />
              </div>
            ))}
          </section>

          <section style={styles.panel}>
            <h2 style={styles.panelTitle}>
              <Lock color="#42dc85" size={22} /> Change Password
            </h2>
            <p style={styles.muted}>
              Update your account password.
            </p>

            <div style={styles.twoColumns}>
              <div>
                <label style={styles.label}>Current Password</label>
                <input
                  style={styles.input}
                  type="password"
                  value={password.current}
                  onChange={(e) =>
                    setPassword({ ...password, current: e.target.value })
                  }
                  placeholder="Enter current password"
                />
              </div>

              <div>
                <label style={styles.label}>New Password</label>
                <div style={{ position: "relative" }}>
                  <input
                    style={{ ...styles.input, paddingRight: "45px" }}
                    type={showPassword ? "text" : "password"}
                    value={password.newPassword}
                    onChange={(e) =>
                      setPassword({
                        ...password,
                        newPassword: e.target.value,
                      })
                    }
                    placeholder="Enter new password"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    style={{
                      position: "absolute",
                      right: "12px",
                      top: "12px",
                      background: "transparent",
                      border: "none",
                      color: "#9bb8aa",
                      cursor: "pointer",
                    }}
                  >
                    {showPassword ? <EyeOff size={19} /> : <Eye size={19} />}
                  </button>
                </div>
              </div>

              <div>
                <label style={styles.label}>Confirm New Password</label>
                <input
                  style={styles.input}
                  type="password"
                  value={password.confirm}
                  onChange={(e) =>
                    setPassword({ ...password, confirm: e.target.value })
                  }
                  placeholder="Confirm new password"
                />
              </div>
            </div>

            <p style={styles.muted}>
              Password changes are currently demonstration-only. Real account
              security will be implemented with backend authentication.
            </p>
          </section>

          <button type="submit" style={styles.button}>
            <Save size={19} /> Save Settings
          </button>
        </form>
      </main>
    </div>
  );
}

export default Settings;
