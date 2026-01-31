import React, { useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import './Navbar.css';
import logo from '../assets/images/logo.png';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const { cartCount } = useCart();
  const { user } = useAuth();

  const toggleMenu = () => setIsOpen(!isOpen);

  return (
    <nav className="navbar glass-panel">
      <div className="nav-content">
        <div className="logo">
          <Link to="/">
            <img src={logo} alt="Soorya Industries" className="nav-logo" />
          </Link>
        </div>

        <div className="mobile-toggle" onClick={toggleMenu}>
          <span className={`bar ${isOpen ? 'open' : ''}`}></span>
          <span className={`bar ${isOpen ? 'open' : ''}`}></span>
          <span className={`bar ${isOpen ? 'open' : ''}`}></span>
        </div>

        <ul className={`nav-links ${isOpen ? 'active' : ''}`}>
          <li>
            <NavLink to="/" className={({ isActive }) => (isActive ? 'active-link' : '')} onClick={() => setIsOpen(false)}>
              Home
            </NavLink>
          </li>

          {user && user.role === 'admin' && (
            <li>
              <NavLink to="/admin" className={({ isActive }) => (isActive ? 'active-link' : '')} style={{ color: '#facc15' }} onClick={() => setIsOpen(false)}>
                Admin
              </NavLink>
            </li>
          )}

          <li>
            <NavLink to="/wishlist" className={({ isActive }) => (isActive ? 'active-link' : '')} onClick={() => setIsOpen(false)}>
              Wishlist
            </NavLink>
          </li>
          <li>
            <NavLink to="/cart" className={({ isActive }) => (isActive ? 'active-link' : '')} onClick={() => setIsOpen(false)}>
              Cart {cartCount > 0 && <span className="cart-badge">({cartCount})</span>}
            </NavLink>
          </li>
          <li>
            <NavLink to="/profile" className={({ isActive }) => (isActive ? 'active-link' : '')} onClick={() => setIsOpen(false)}>
              Profile
            </NavLink>
          </li>
          {!user && (
            <li>
              <Link to="/login" className="btn-primary" onClick={() => setIsOpen(false)}>Login</Link>
            </li>
          )}
        </ul>
      </div>
    </nav>
  );
};

export default Navbar;
