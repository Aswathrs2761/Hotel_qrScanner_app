import React from "react";
import { Outlet } from "react-router-dom";
import Navbar from "../Navbar/Navbar";
import "./Layout.css"

const Layout = () => {
  return (
    <div className="layout-container">
      <Navbar />
      <div className="content-area">
        <Outlet />
      </div>
    </div>
  );
};

export default Layout;
