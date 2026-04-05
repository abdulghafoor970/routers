import React from "react";
import { Link, Outlet } from "react-router-dom"; // ✅ import Link and Outlet from react-router-dom

const Dashboard = () => {
  return (
    <>
      <h2>Dashboard</h2>
      <nav>
        <Link to="public">Public</Link>
        <Link to="setting">Setting</Link>
      </nav>

      {/* Nested routes will render here */}
      <Outlet />
    </>
  );
};

export default Dashboard;
