import React from "react";
import { Routes, Route } from "react-router-dom";
import Home from "../Pages/Home";
import AboutUs from "../Pages/AboutUs";
import Services from "../Pages/Services";
import ContactUs from "../Pages/ContactUs";
import NotFound from "../Pages/NotFound";
import Public from "../Pages/Public";
import Setting from "../Pages/Setting";
import Dashboard from "../Pages/Dashboard";
import Login from "../Components/Login"; // optional

const ReactRouters = () => {
  return (
    <Routes>
      <Route path="/" element={<Home />} /> {/* default route */}
      <Route path="/home" element={<Home />} />
      <Route path="/aboutus" element={<AboutUs />} />
      <Route path="/contactus" element={<ContactUs />} />
      <Route path="/services" element={<Services />} />
      <Route path="/login" element={<Login />} />
      {/* Dashboard with nested routes */}
      <Route path="/dashboard" element={<Dashboard />}>
        <Route path="public" element={<Public />} /> {/* relative path */}
        <Route path="setting" element={<Setting />} /> {/* relative path */}
      </Route>
      <Route path="*" element={<NotFound />} /> {/* fallback route */}
      
    </Routes>
  );
};

export default ReactRouters;
