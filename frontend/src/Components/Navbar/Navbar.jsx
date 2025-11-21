import React from 'react';
import "./Navbar.css"
import { useLocation, useNavigate } from 'react-router';

const Navbar = () => {
    const navigate = useNavigate ();
  const loc = useLocation();

  return (
    <div className="navbar">

      <button
        className={`nav-btn ${loc.pathname === "/" ? "active" : ""}`}
        onClick={() => navigate("/")}
      >
        Dashboard
      </button>

      <button
        className={`nav-btn ${loc.pathname === "/Live_Orders" ? "active" : ""}`}
        onClick={() => navigate("/Live_Orders")}
      >
        Live Orders
      </button>

      <button
        className={`nav-btn ${loc.pathname === "/contact" ? "active" : ""}`}
        onClick={() => navigate("/contact")}
      >
        Contact
      </button>
    </div>
  );
};

export default Navbar;