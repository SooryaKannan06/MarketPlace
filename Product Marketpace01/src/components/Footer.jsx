import React from 'react';
import { Link } from 'react-router-dom';
import './Footer.css';
import logo from '../assets/images/logo.png';

const Footer = () => {
    return (
        <footer className="footer" id="footer">
            <div className="container footer-content">
                <div className="footer-section brand">
                    <img src={logo} alt="Soorya Industries" className="footer-logo" />
                    <p>Experience The Better way of lighting with Soorya Industries. Quality products for both wholesale and retail.</p>
                </div>

                <div className="footer-section links">
                    <h3>Quick Links</h3>
                    <ul>
                        <li><Link to="/">Home</Link></li>
                        <li><Link to="/wishlist">Wishlist</Link></li>
                        <li><Link to="/cart">Cart</Link></li>
                        <li><Link to="/profile">Profile</Link></li>
                    </ul>
                </div>

                <div className="footer-section contact">
                    <h3>Contact Us</h3>
                    <p>Email: info@sooryaindustries.com</p>
                    <p>Phone: +1 234 567 890</p>
                    <div className="social-icons">
                        {/* Placeholders for social icons */}
                        <span>FB</span>
                        <span>IG</span>
                        <span>TW</span>
                    </div>
                </div>
            </div>
            <div className="footer-bottom">
                <p>&copy; {new Date().getFullYear()} Soorya Industries. All rights reserved.</p>
            </div>
        </footer>
    );
};

export default Footer;
