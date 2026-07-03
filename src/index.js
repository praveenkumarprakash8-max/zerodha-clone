import React, { useState, useEffect } from "react";
import ReactDOM from "react-dom/client";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import "./index.css";

// SABHI PATHS ME 'Landing_page' KA 'L' CAPITAL HAI
import HomePage from "./Landing_page/home/HomePage";
import AboutPage from "./Landing_page/about/AboutPage";
import ProductPage from "./Landing_page/products/ProductPage";
import PricingPage from "./Landing_page/pricing/PricingPage";
import SupportPage from "./Landing_page/support/SupportPage";
import Signup from "./Landing_page/signup/Signup";
import NotFound from "./Landing_page/NotFound";
import Navbar from "./Landing_page/Navbar";
import Footer from "./Landing_page/Footer";

// Agar Menu component dashboard ke liye use kar rahe hain to sahi path check karein
// import Menu from "./components/Menu";

// 1. Dashboard Layout Component
const DashboardLayout = () => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const savedUser = localStorage.getItem("kite_user");
    if (savedUser) {
      setUser(JSON.parse(savedUser));
    }
    setLoading(false);
  }, []);

  const handleLogout = () => {
    const confirmLogout = window.confirm("Kya aap logout karna chahte hain?");
    if (confirmLogout) {
      localStorage.removeItem("kite_user");
      window.location.href = "/";
    }
  };

  if (loading)
    return (
      <div style={{ textAlign: "center", marginTop: "20%" }}>Loading...</div>
    );

  if (!user) {
    return <Navigate to="/signup" replace />;
  }

  return (
    <div
      className="dashboard-container"
      style={{ display: "flex", padding: "20px" }}
    >
      <div className="dashboard-content" style={{ flex: 1 }}>
        <h1>Welcome back, {user.name}!</h1>
        <p>Aapka trading dashboard taiyar hai.</p>
        <button onClick={handleLogout} className="btn btn-danger">
          Logout
        </button>
      </div>
    </div>
  );
};

// 2. Main Root Component
const RootComponent = () => {
  const isDashboard = window.location.pathname.startsWith("/dashboard");

  const handleSignupSuccess = (userData) => {
    window.location.href = "/dashboard";
  };

  return (
    <>
      {!isDashboard && <Navbar />}

      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route
          path="/signup"
          element={<Signup onSignupSuccess={handleSignupSuccess} />}
        />
        <Route path="/about" element={<AboutPage />} />
        <Route path="/product" element={<ProductPage />} />
        <Route path="/pricing" element={<PricingPage />} />
        <Route path="/support" element={<SupportPage />} />
        <Route path="/dashboard" element={<DashboardLayout />} />
        <Route path="*" element={<NotFound />} />
      </Routes>

      {!isDashboard && <Footer />}
    </>
  );
};

const root = ReactDOM.createRoot(document.getElementById("root"));
root.render(
  <BrowserRouter>
    <RootComponent />
  </BrowserRouter>,
);
