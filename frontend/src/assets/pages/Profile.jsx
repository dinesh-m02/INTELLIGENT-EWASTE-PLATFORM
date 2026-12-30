
import React, { useState } from "react";
import { Link, NavLink } from "react-router-dom";
import {
  Recycle,
  LayoutDashboard,
  Upload,
  Cpu,
  Package,
  Leaf,
  Settings,
  UserCircle,
  Save,
  ArrowLeft,
  Camera,
  Mail,
  Phone,
  MapPin,
  FileText,
  CheckCircle,
} from "lucide-react";

function Profile() {
  const savedProfile = JSON.parse(
    localStorage.getItem("ecorecover_profile") || "{}"
  );

  const [profile, setProfile] = useState({
    name: savedProfile.name || "EcoRecover User",
    email: savedProfile.email || "",
    phone: savedProfile.phone || "",
    location: savedProfile.location || "",
    bio: savedProfile.bio || "Passionate about electronic waste recovery and sustainability.",
    image: savedProfile.image || "",
  });

  const [message, setMessage] = useState("");

  const menuItems = [
    { label: "Dashboard", path: "/dashboard", icon: LayoutDashboard },
    { label: "Upload E-Waste", path: "/upload", icon: Upload },
    { label: "AI Detection", path: "/detection", icon: Cpu },
    { label: "Recovery", path: "/recovery", icon: Package },
    { label: "Environmental Impact", path: "/environmental-impact", icon: Leaf },
    { label: "Settings", path: "/settings", icon: Settings },
  ];

  const handleChange = (e) => {
    setProfile({
      ...profile,
      [e.target.name]: e.target.value,
    });
    setMessage("");
  };

  const handleImage = (e) => {
    const file = e.target.files?.[0];

    if (!file) return;

    if (!file.type.startsWith("image/")) {
      alert("Please select a valid image.");
      return;
    }

    if (file.size > 1024 * 1024) {
      alert("Please select an image smaller than 1 MB.");
      return;
    }

    const reader = new FileReader();

    reader.onload = () => {
      setProfile((previous) => ({
        ...previous,
        image: reader.result,
      }));
      setMessage("");
    };

    reader.readAsDataURL(file);
  };

  const handleSave = (e) => {
    e.preventDefault();

    try {
      localStorage.setItem(
        "ecorecover_profile",
        JSON.stringify(profile)
      );

      setMessage("Profile updated successfully!");
    } catch {
      setMessage("Unable to save profile. Try a smaller image.");
    }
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
      width: "245px",
      minWidth: "245px",
      background: "#0e2c23",
      padding: "25px 18px",
      boxSizing: "border-box",
      display: "flex",
      flexDirection: "column",
    },
    logo: {
      display: "flex",
      alignItems: "center",
      gap: "10px",
      color: "#42dc85",
      fontSize: "22px",
      fontWeight: "bold",
      marginBottom: "45px",
    },
    menuTitle: {
      color: "#829f91",
      fontSize: "12px",
      marginBottom: "18px",
    },
    nav: {
      display: "flex",
      alignItems: "center",
      gap: "12px",
      padding: "13px",
      marginBottom: "7px",
      borderRadius: "9px",
      color: "#c0d4c9",
      textDecoration: "none",
      fontSize: "14px",
    },
    active: {
      background: "#194b37",
      color: "#42dc85",
    },
    main: {
      flex: 1,
      minWidth: 0,
      padding: "30px",
    },
    header: {
      display: "flex",
      justifyContent: "space-between",
      alignItems: "center",
      marginBottom: "30px",
      flexWrap: "wrap",
      gap: "15px",
    },
    muted: {
      color: "#9bb8aa",
      fontSize: "14px",
    },
    panel: {
      maxWidth: "850px",
      background: "#102f25",
      border: "1px solid #214a39",
      borderRadius: "15px",
      padding: "30px",
    },
    avatar: {
      width: "110px",
      height: "110px",
      borderRadius: "50%",
      background: "#194b37",
      border: "3px solid #42dc85",
      display: "grid",
      placeItems: "center",
      overflow: "hidden",
      color: "#42dc85",
    },
    image: {
      width: "100%",
      height: "100%",
      objectFit: "cover",
    },
    photoArea: {
      display: "flex",
      alignItems: "center",
      gap: "22px",
      flexWrap: "wrap",
      marginBottom: "30px",
    },
    uploadLabel: {
      display: "inline-flex",
      alignItems: "center",
      gap: "8px",
      padding: "11px 15px",
      background: "#194b37",
      color: "#42dc85",
      borderRadius: "8px",
      cursor: "pointer",
      fontSize: "13px",
    },
    grid: {
      display: "grid",
      gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
      gap: "20px",
    },
    field: {
      display: "flex",
      flexDirection: "column",
      gap: "9px",
    },
    label: {
      color: "#c0d4c9",
      fontSize: "14px",
    },
    input: {
      width: "100%",
      padding: "13px",
      background: "#081f18",
      color: "#f1f7f3",
      border: "1px solid #28513e",
      borderRadius: "8px",
      outline: "none",
      boxSizing: "border-box",
      fontSize: "14px",
    },
    button: {
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      gap: "9px",
      padding: "14px 25px",
      marginTop: "25px",
      background: "#39d980",
      color: "#07351f",
      border: "none",
      borderRadius: "8px",
      fontWeight: "bold",
      cursor: "pointer",
    },
    success: {
      color: "#4ade80",
      marginTop: "18px",
      fontSize: "14px",
    },
  };

  return (
    <div style={styles.app}>
      <aside style={styles.sidebar}>
        <div style={styles.logo}>
          <Recycle size={29} />
          EcoRecover
        </div>

        <p style={styles.menuTitle}>MAIN MENU</p>

        {menuItems.map((item) => {
          const Icon = item.icon;

          return (
            <NavLink
              key={item.path}
              to={item.path}
              style={({ isActive }) => ({
                ...styles.nav,
                ...(isActive ? styles.active : {}),
              })}
            >
              <Icon size={19} />
              {item.label}
            </NavLink>
          );
        })}

        <NavLink
          to="/profile"
          style={({ isActive }) => ({
            ...styles.nav,
            ...(isActive ? styles.active : {}),
          })}
        >
          <UserCircle size={19} />
          My Profile
        </NavLink>

        <Link to="/" style={{ ...styles.nav, marginTop: "auto" }}>
          <ArrowLeft size={19} />
          Back to Home
        </Link>
      </aside>

      <main style={styles.main}>
        <header style={styles.header}>
          <div>
            <h1 style={{ margin: 0, fontSize: "29px" }}>
              My Profile
            </h1>
            <p style={styles.muted}>
              Manage your personal information.
            </p>
          </div>

          <UserCircle size={35} color="#42dc85" />
        </header>

        <section style={styles.panel}>
          <h2 style={{ marginTop: 0 }}>Personal Information</h2>

          <p style={styles.muted}>
            Update your EcoRecover account details below.
          </p>

          <form onSubmit={handleSave}>
            <div style={styles.photoArea}>
              <div style={styles.avatar}>
                {profile.image ? (
                  <img
                    src={profile.image}
                    alt="Profile"
                    style={styles.image}
                  />
                ) : (
                  <UserCircle size={75} />
                )}
              </div>

              <div>
                <h3 style={{ marginBottom: "10px" }}>
                  Profile Picture
                </h3>

                <label style={styles.uploadLabel}>
                  <Camera size={17} />
                  Upload Photo

                  <input
                    type="file"
                    accept="image/*"
                    onChange={handleImage}
                    style={{ display: "none" }}
                  />
                </label>

                <p style={styles.muted}>
                  Image size: Maximum 1 MB
                </p>
              </div>
            </div>

            <div style={styles.grid}>
              <div style={styles.field}>
                <label style={styles.label}>Full Name</label>
                <input
                  style={styles.input}
                  name="name"
                  value={profile.name}
                  onChange={handleChange}
                  placeholder="Enter your name"
                  required
                />
              </div>

              <div style={styles.field}>
                <label style={styles.label}>
                  <Mail size={15} /> Email Address
                </label>
                <input
                  style={styles.input}
                  type="email"
                  name="email"
                  value={profile.email}
                  onChange={handleChange}
                  placeholder="Enter your email"
                  required
                />
              </div>

              <div style={styles.field}>
                <label style={styles.label}>
                  <Phone size={15} /> Phone Number
                </label>
                <input
                  style={styles.input}
                  type="tel"
                  name="phone"
                  value={profile.phone}
                  onChange={handleChange}
                  placeholder="Enter phone number"
                />
              </div>

              <div style={styles.field}>
                <label style={styles.label}>
                  <MapPin size={15} /> Location
                </label>
                <input
                  style={styles.input}
                  name="location"
                  value={profile.location}
                  onChange={handleChange}
                  placeholder="Enter your location"
                />
              </div>
            </div>

            <div style={{ ...styles.field, marginTop: "22px" }}>
              <label style={styles.label}>
                <FileText size={15} /> About Me
              </label>

              <textarea
                style={{
                  ...styles.input,
                  minHeight: "110px",
                  resize: "vertical",
                }}
                name="bio"
                value={profile.bio}
                onChange={handleChange}
                placeholder="Write something about yourself..."
              />
            </div>

            <button type="submit" style={styles.button}>
              <Save size={19} />
              Save Profile
            </button>

            {message && (
              <p style={styles.success}>
                <CheckCircle
                  size={17}
                  style={{ verticalAlign: "middle" }}
                />{" "}
                {message}
              </p>
            )}
          </form>
        </section>

        <p style={{ ...styles.muted, marginTop: "25px" }}>
          © 2026 EcoRecover | Intelligent E-Waste Component Recovery Platform
        </p>
      </main>
    </div>
  );
}

export default Profile;
