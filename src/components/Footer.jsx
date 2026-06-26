import React from 'react';
import { Link } from 'react-router-dom';
import './Footer.css';

const Footer = () => {
  return (
    <footer className="footer bg-dark">
      <div className="footer-pattern"></div>
      <div className="container footer-content">
        <div className="footer-section brand">
          <h2 className="logo">Printopia</h2>
          <p className="tagline">Celebrate African Culture Through Art</p>
          <div className="contact-info">
            <p>123 Gallery Row, Arts District</p>
            <p>contact@printopia.com</p>
            <p>+1 (555) 123-4567</p>
          </div>
        </div>

        <div className="footer-section links">
          <h3>Explore</h3>
          <ul>
            <li><Link to="/gallery">Gallery</Link></li>
            <li><Link to="/commissions">Custom Commissions</Link></li>
            <li><Link to="/artists">Our Artists</Link></li>
            <li><Link to="/about">About Us</Link></li>
          </ul>
        </div>

        <div className="footer-section support">
          <h3>Support</h3>
          <ul>
            <li><Link to="/faq">Common Questions</Link></li>
            <li><Link to="/shipping">Shipping Policy</Link></li>
            <li><Link to="/returns">Returns & Refunds</Link></li>
            <li><Link to="/contact">Contact Us</Link></li>
          </ul>
        </div>

        <div className="footer-section newsletter">
          <h3>Discover Authentic Art</h3>
          <p>Join our newsletter for new releases and artist features.</p>
          <form className="newsletter-form" onSubmit={(e) => e.preventDefault()}>
            <input type="email" placeholder="Your Email Address" required />
            <button type="submit" className="btn-primary">SUBSCRIBE</button>
          </form>
        </div>
      </div>
      
      <div className="footer-bottom container">
        <p>&copy; {new Date().getFullYear()} Printopia. All rights reserved.</p>
        <div className="social-links">
          <a href="#" aria-label="Instagram">IG</a>
          <a href="#" aria-label="Facebook">FB</a>
          <a href="#" aria-label="Twitter">TW</a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
