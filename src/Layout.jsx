import React from "react";
import { Outlet } from "react-router";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import PlacementCompany from "./pages/Placements/PlacementCompany";

const Layout = () => {
  return (
    <div>
      <Navbar />
      <Outlet />
      <PlacementCompany />
      <Footer />
    </div>
  );
};

export default Layout;
