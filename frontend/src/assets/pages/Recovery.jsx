
import React, { useState } from "react";
import { Link, NavLink } from "react-router-dom";
import {
  Recycle,
  LayoutDashboard,
  Upload,
  Cpu,
  Package,
  Leaf,
  Settings as SettingsIcon,
  Bell,
  Search,
  Plus,
  Trash2,
  Wrench,
  CheckCircle,
  Box,
} from "lucide-react";

function Recovery() {
  const [components, setComponents] = useState([
    { id: 1, name: "RAM Module", type: "Memory", category: "Reusable", quantity: 5 },
    { id: 2, name: "Circuit Board", type: "PCB", category: "Repairable", quantity: 3 },
    { id: 3, name: "Damaged Capacitor", type: "Capacitor", category: "Recyclable", quantity: 8 },
  ]);

  const [name, setName] = useState("");
  const [type, setType] = useState("Electronic Component");
  const [category, setCategory] = useState("Reusable");
  const [quantity, setQuantity] = useState("1");
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("All");

  const menuItems = [
    { label: "Dashboard", path: "/dashboard", icon: LayoutDashboard },
    { label: "Upload E-Waste", path: "/upload", icon: Upload },
    { label: "AI Detection", path: "/detection", icon: Cpu },
    { label: "Recovery", path: "/recovery", icon: Package },
    { label: "Environmental Impact", path: "/environmental-impact", icon: Leaf },
    { label: "Settings", path: "/settings", icon: SettingsIcon },
  ];

  const addComponent = (e) => {
    e.preventDefault();

    if (!name.trim() || Number(quantity) < 1) return;

    setComponents((previous) => [
      ...previous,
      {
        id: Date.now(),
        name: name.trim(),
        type,
        category,
        quantity: Number(quantity),
      },
    ]);

    setName("");
    setType("Electronic Component");
    setCategory("Reusable");
    setQuantity("1");
  };

  const deleteComponent = (id) => {
    setComponents((previous) =>
      previous.filter((item) => item.id !== id)
    );
  };

  const reusable = components
    .filter((item) => item.category === "Reusable")
    .reduce((sum, item) => sum + item.quantity, 0);

  const repairable = components
    .filter((item) => item.category === "Repairable")
    .reduce((sum, item) => sum + item.quantity, 0);

  const recyclable = components
    .filter((item) => item.category === "Recyclable")
    .reduce((sum, item) => sum + item.quantity, 0);

  const total = reusable + repairable + recyclable;

  const filteredComponents = components.filter((item) => {
    const matchesSearch =
      item.name.toLowerCase().includes(search.toLowerCase()) ||
      item.type.toLowerCase().includes(search.toLowerCase());

    const matchesFilter =
      filter === "All" || item.category === filter;

    return matchesSearch && matchesFilter;
  });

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
      display: "flex",
      flexDirection: "column",
      position: "sticky",
      top: 0,
      height: "100vh",
      overflowY: "auto",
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
      fontSize: "15px",
      cursor: "pointer",
      transition: "0.2s",
      width: "100%",
      boxSizing: "border-box",
      flexShrink: 0,
    },
    activeNav: {
      background: "#194b37",
      color: "#42dc85",
    },
    sidebarBottom: {
      marginTop: "auto",
      paddingTop: "15px",
    },
    main: {
      flex: 1,
      minWidth: 0,
      padding: "27px 34px",
      overflowX: "hidden",
    },
    topbar: {
      display: "flex",
      justifyContent: "space-between",
      alignItems: "center",
      flexWrap: "wrap",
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
      marginBottom: "32px",
      display: "flex",
      justifyContent: "space-between",
      alignItems: "center",
      gap: "20px",
      flexWrap: "wrap",
    },
    heroLabel: {
      color: "#b4f2cd",
      fontSize: "15px",
      letterSpacing: "1px",
    },
    heroTitle: {
      fontSize: "30px",
      margin: "8px 0",
    },
    heroText: {
      color: "#e1f4e8",
      fontSize: "15px",
    },
    heroIcon: {
      color: "#7af0ac",
    },
    sectionTitle: {
      fontSize: "21px",
      marginBottom: "20px",
    },
    stats: {
      display: "grid",
      gridTemplateColumns: "repeat(auto-fit, minmax(190px, 1fr))",
      gap: "18px",
      marginBottom: "32px",
    },
    card: {
      background: "#102f25",
      border: "1px solid #214a39",
      borderRadius: "15px",
      padding: "23px",
    },
    statIcon: {
      color: "#42dc85",
      marginBottom: "12px",
    },
    statLabel: {
      color: "#a0bcae",
      fontSize: "14px",
    },
    statNumber: {
      fontSize: "29px",
      fontWeight: "bold",
      margin: "7px 0",
    },
    muted: {
      color: "#9bb8aa",
      fontSize: "13px",
    },
    contentGrid: {
      display: "grid",
      gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 350px), 1fr))",
      gap: "22px",
      alignItems: "start",
    },
    panel: {
      background: "#102f25",
      border: "1px solid #214a39",
      borderRadius: "15px",
      padding: "24px",
      minWidth: 0,
    },
    label: {
      display: "block",
      color: "#b5cbbf",
      fontSize: "14px",
      marginTop: "17px",
      marginBottom: "8px",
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
      width: "100%",
      border: "none",
      background: "#39d980",
      color: "#07351f",
      padding: "14px",
      borderRadius: "9px",
      fontSize: "15px",
      fontWeight: "bold",
      cursor: "pointer",
      marginTop: "22px",
      display: "flex",
      justifyContent: "center",
      alignItems: "center",
      gap: "9px",
    },
    toolbar: {
      display: "flex",
      gap: "10px",
      flexWrap: "wrap",
      margin: "18px 0",
    },
    search: {
      flex: "1 1 160px",
      display: "flex",
      alignItems: "center",
      gap: "9px",
      background: "#081f18",
      border: "1px solid #28513e",
      borderRadius: "8px",
      padding: "0 12px",
      minWidth: 0,
    },
    searchInput: {
      background: "transparent",
      color: "white",
      border: "none",
      outline: "none",
      padding: "12px 0",
      width: "100%",
      minWidth: 0,
    },
    table: {
      width: "100%",
      borderCollapse: "collapse",
      minWidth: "540px",
    },
    th: {
      textAlign: "left",
      padding: "15px 12px",
      color: "#8fab9c",
      fontSize: "13px",
      borderBottom: "1px solid #28513e",
    },
    td: {
      padding: "17px 12px",
      borderBottom: "1px solid #214536",
      fontSize: "14px",
    },
    footer: {
      textAlign: "center",
      color: "#829f91",
      fontSize: "12px",
      marginTop: "35px",
    },
  };

  const statusStyle = (status) => ({
    display: "inline-block",
    padding: "6px 10px",
    borderRadius: "20px",
    fontSize: "12px",
    fontWeight: "bold",
    color:
      status === "Reusable"
        ? "#54e69a"
        : status === "Repairable"
        ? "#f4c66b"
        : "#78baff",
    background:
      status === "Reusable"
        ? "#123d2b"
        : status === "Repairable"
        ? "#42351d"
        : "#17344a",
  });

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

          return (
            <NavLink
              key={item.path}
              to={item.path}
              style={({ isActive }) => ({
                ...styles.navItem,
                ...(isActive ? styles.activeNav : {}),
              })}
            >
              <Icon size={20} />
              <span>{item.label}</span>
            </NavLink>
          );
        })}

        <div style={styles.sidebarBottom}>
          <Link to="/" style={styles.navItem}>
            <Recycle size={20} />
            <span>Back to Home</span>
          </Link>
        </div>
      </aside>

      <main style={styles.main}>
        <header style={styles.topbar}>
          <div>
            <h1 style={{ fontSize: "30px", margin: 0 }}>
              Component Recovery
            </h1>
            <p style={styles.subtitle}>
              Manage and organize recovered electronic components.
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
            <div style={styles.heroLabel}>E-WASTE RECOVERY CENTER</div>
            <h1 style={styles.heroTitle}>
              Give Every Component a Second Life.
            </h1>
            <p style={styles.heroText}>
              Track reusable, repairable and recyclable electronic components.
            </p>
          </div>
          <Recycle size={95} style={styles.heroIcon} />
        </section>

        <h2 style={styles.sectionTitle}>Recovery Overview</h2>

        <section style={styles.stats}>
          {[
            { label: "Reusable Components", value: reusable, note: "Ready for reuse", icon: CheckCircle },
            { label: "Repairable Components", value: repairable, note: "Need repair or testing", icon: Wrench },
            { label: "Recyclable Components", value: recyclable, note: "Ready for recycling", icon: Recycle },
            { label: "Total Components", value: total, note: "All managed components", icon: Box },
          ].map((item) => {
            const Icon = item.icon;
            return (
              <div style={styles.card} key={item.label}>
                <Icon size={28} style={styles.statIcon} />
                <div style={styles.statLabel}>{item.label}</div>
                <div style={styles.statNumber}>{item.value}</div>
                <div style={styles.muted}>{item.note}</div>
              </div>
            );
          })}
        </section>

        <div style={styles.contentGrid}>
          <section style={styles.panel}>
            <h2 style={{ fontSize: "20px", marginTop: 0 }}>
              <Plus size={20} style={{ verticalAlign: "middle" }} /> Add Component
            </h2>
            <p style={styles.muted}>Enter details of a recovered component.</p>

            <form onSubmit={addComponent}>
              <label style={styles.label}>Component Name</label>
              <input
                style={styles.input}
                placeholder="e.g. RAM Module"
                value={name}
                onChange={(e) => setName(e.target.value)}
                required
              />

              <label style={styles.label}>Component Type</label>
              <input
                style={styles.input}
                value={type}
                onChange={(e) => setType(e.target.value)}
                required
              />

              <label style={styles.label}>Recovery Category</label>
              <select
                style={styles.input}
                value={category}
                onChange={(e) => setCategory(e.target.value)}
              >
                <option value="Reusable">Reusable</option>
                <option value="Repairable">Repairable</option>
                <option value="Recyclable">Recyclable</option>
              </select>

              <label style={styles.label}>Quantity</label>
              <input
                style={styles.input}
                type="number"
                min="1"
                value={quantity}
                onChange={(e) => setQuantity(e.target.value)}
                required
              />

              <button type="submit" style={styles.button}>
                <Plus size={18} /> Add Component
              </button>
            </form>
          </section>

          <section style={styles.panel}>
            <h2 style={{ fontSize: "20px", marginTop: 0 }}>
              Recovered Components
            </h2>
            <p style={styles.muted}>
              View and manage your recovered component inventory.
            </p>

            <div style={styles.toolbar}>
              <div style={styles.search}>
                <Search size={18} color="#8fab9c" />
                <input
                  style={styles.searchInput}
                  placeholder="Search components..."
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                />
              </div>

              <select
                style={{ ...styles.input, width: "auto", flex: "0 1 150px" }}
                value={filter}
                onChange={(e) => setFilter(e.target.value)}
              >
                <option value="All">All Categories</option>
                <option value="Reusable">Reusable</option>
                <option value="Repairable">Repairable</option>
                <option value="Recyclable">Recyclable</option>
              </select>
            </div>

            <div style={{ overflowX: "auto" }}>
              <table style={styles.table}>
                <thead>
                  <tr>
                    <th style={styles.th}>COMPONENT</th>
                    <th style={styles.th}>CATEGORY</th>
                    <th style={styles.th}>QTY</th>
                    <th style={styles.th}>ACTION</th>
                  </tr>
                </thead>
                <tbody>
                  {filteredComponents.map((item) => (
                    <tr key={item.id}>
                      <td style={styles.td}>
                        <strong>{item.name}</strong>
                        <div style={styles.muted}>{item.type}</div>
                      </td>
                      <td style={styles.td}>
                        <span style={statusStyle(item.category)}>
                          {item.category}
                        </span>
                      </td>
                      <td style={styles.td}>{item.quantity}</td>
                      <td style={styles.td}>
                        <button
                          type="button"
                          onClick={() => deleteComponent(item.id)}
                          title="Delete component"
                          style={{
                            background: "#3b2021",
                            color: "#ff8c8c",
                            border: "none",
                            borderRadius: "7px",
                            padding: "8px",
                            cursor: "pointer",
                          }}
                        >
                          <Trash2 size={16} />
                        </button>
                      </td>
                    </tr>
                  ))}

                  {filteredComponents.length === 0 && (
                    <tr>
                      <td colSpan="4" style={{ ...styles.td, textAlign: "center" }}>
                        No components found.
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          </section>
        </div>

        <footer style={styles.footer}>
          © 2026 EcoRecover | Intelligent E-Waste Component Recovery Platform
        </footer>
      </main>
    </div>
  );
}

export default Recovery;
