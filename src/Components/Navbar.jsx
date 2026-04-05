import React from 'react';
import { Link } from 'react-router-dom';

const Navbar = () => {
  return (
    <nav >
      <Link to="/home">Home</Link>
      <Link to="/aboutus">About Us</Link>
      <Link to="/contactus">Contact Us</Link>
      <Link to="/services">Services</Link>
      <Link to="/dashboard">Dashboard</Link>
    </nav>
  );
}

export default Navbar;