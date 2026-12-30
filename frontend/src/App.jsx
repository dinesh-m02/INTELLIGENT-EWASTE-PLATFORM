
import React from "react";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";

import Home from "./assets/pages/Home.jsx";
import Login from "./assets/pages/Login.jsx";
import Register from "./assets/pages/Register.jsx";
import Dashboard from "./assets/pages/Dashboard.jsx";
import UploadWaste from "./assets/pages/UploadWaste.jsx";
import Detection from "./assets/pages/Detection.jsx";
import Recovery from "./assets/pages/Recovery.jsx";
import EnvironmentalImpact from "./assets/pages/EnvironmentalImpact.jsx";
import Settings from "./assets/pages/Settings.jsx";
import Profile from "./assets/pages/Profile.jsx";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />

        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/upload" element={<UploadWaste />} />
        <Route path="/detection" element={<Detection />} />
        <Route path="/recovery" element={<Recovery />} />
        <Route path="/profile" element={<Profile />} />
        <Route
          path="/environmental-impact"
          element={<EnvironmentalImpact />}
        />

        <Route path="/settings" element={<Settings />} />

        {/* Redirect unknown URLs to Home */}
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
