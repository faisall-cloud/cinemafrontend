import React from 'react';
import { NavLink } from 'react-router-dom';
import cinestream from '../assets/cinestream.png';
import './Navbar.css';

const Navbar = () => {
  return (
    <header className="navbar">
      <div className="navbar-container">
        <div className="navbar-logo">
          <img src={cinestream} alt="CineStream Logo" />
          
        </div>
        <div className="navbar-links">
          <NavLink to="/Front" className="nav-link">Home</NavLink>
          <NavLink to="/food" className="nav-link">Food & Drinks</NavLink>
          <NavLink to="/showtime" className="nav-link">Showtime</NavLink>
          <NavLink to="/reservation" className="nav-link">Reservation</NavLink>
          <NavLink to="/contact" className="nav-link">Contact Us</NavLink>
          
        </div>
        <NavLink to="/cart" >Cart</NavLink>
      </div>
    </header>
  );
};

export default Navbar;
