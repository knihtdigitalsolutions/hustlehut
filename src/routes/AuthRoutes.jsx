import React from "react";
import {
  BrowserRouter as Router,
  Routes,
  Route,
  Navigate,
} from "react-router-dom";

//pages
import Home from "../pages/Home";
import About from "../pages/AboutUs";
import Services from "../pages/Services";
import Contact from "../pages/ContactUs";

// import { Layout } from '../layouts/Layout';

const AuthRoutes = () => {
  const user = { role: "Admin", name: "John Doe" }; // Mock user data, replace with actual (auth) context

  return (
    <Routes>
      {/* Public routes wrapped in Layout */}
      <Route>
        <Route path="/" element={<Navigate replace to="/home" />} />
        <Route path="/home" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/services" element={<Services />} />
        <Route path="/contact" element={<Contact />} />
      </Route>
    </Routes>
  );
};

export default AuthRoutes;
