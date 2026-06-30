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
          <p className="tagline">Curating Masterpieces, Elevating Spaces</p>
          <div className="contact-info">
            <p>Nairobi CBD, Kenya</p>
            <p>marshallmathu84@gmail.com</p>
            <p>0798480715</p>
          </div>
          <div className="social-links">
            <a href="#" aria-label="Instagram">
              <svg viewBox="0 0 24 24" width="20" height="20" stroke="currentColor" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round"><rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path><line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line></svg>
            </a>
            <a href="#" aria-label="Facebook">
              <svg viewBox="0 0 24 24" width="20" height="20" stroke="currentColor" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round"><path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"></path></svg>
            </a>
            <a href="#" aria-label="Twitter">
              <svg viewBox="0 0 24 24" width="20" height="20" stroke="currentColor" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round"><path d="M23 3a10.9 10.9 0 0 1-3.14 1.53 4.48 4.48 0 0 0-7.86 3v1A10.66 10.66 0 0 1 3 4s-4 9 5 13a11.64 11.64 0 0 1-7 2c9 5 20 0 20-11.5a4.5 4.5 0 0 0-.08-.83A7.72 7.72 0 0 0 23 3z"></path></svg>
            </a>
            <a href="#" aria-label="TikTok">
              <svg viewBox="0 0 24 24" width="20" height="20" stroke="currentColor" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round"><path d="M9 12a4 4 0 1 0 4 4V4a5 5 0 0 0 5 5"></path></svg>
            </a>
          </div>
        </div>

        <div className="footer-section links">
          <h3>Explore</h3>
          <ul>
            <li><Link to="/gallery">Gallery</Link></li>
            <li><Link to="/commissions">Custom Art</Link></li>
            <li><Link to="/join">Sell Your Art</Link></li>
            <li><Link to="/artists">Our Artists</Link></li>
            <li><Link to="/about">About Us</Link></li>
          </ul>
        </div>

        <div className="footer-section support">
          <h3>Support</h3>
          <ul>
            <li><a href="/#faq">Common Questions</a></li>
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
        <p className="developer-signature">Designed and Developed by Ultratech solutions</p>
      </div>

      {/* Floating WhatsApp Button */}
      <a 
        href="https://wa.me/254700000000?text=Hello%20Printopia%2C%20I%20would%20like%20to%20inquire%20about%20your%20artpieces" 
        className="whatsapp-float" 
        target="_blank" 
        rel="noopener noreferrer"
        aria-label="Chat with us on WhatsApp"
      >
        <svg viewBox="0 0 24 24" width="32" height="32" fill="currentColor">
          <path d="M20.245 4.093A11.393 11.393 0 0 0 12.185.748C5.875.748.742 5.88.739 12.193a11.376 11.376 0 0 0 1.724 6.074l-1.636 5.975 6.115-1.605a11.413 11.413 0 0 0 5.24 1.272h.005c6.309 0 11.442-5.133 11.446-11.446a11.432 11.432 0 0 0-3.388-8.37zm-8.06 17.514a9.49 9.49 0 0 1-4.843-1.332l-.347-.206-3.599.943.96-3.508-.226-.36a9.458 9.458 0 0 1-1.448-5.056c0-5.23 4.256-9.486 9.49-9.486 2.535.001 4.916.988 6.707 2.781a9.444 9.444 0 0 1 2.775 6.712c-.004 5.232-4.26 9.488-9.492 9.488zm5.2-7.111c-.285-.143-1.688-.833-1.95-.929-.261-.095-.451-.143-.642.143-.19.286-.738.929-.904 1.119-.166.19-.332.214-.617.071-.285-.143-1.205-.444-2.296-1.413-.85-.754-1.424-1.687-1.59-1.973-.166-.285-.017-.44.125-.583.128-.128.285-.333.428-.5.143-.167.19-.286.285-.476.095-.19.048-.357-.024-.5-.071-.143-.642-1.547-.88-2.119-.23-.556-.465-.48-.642-.489-.166-.007-.356-.007-.547-.007s-.5.071-.762.357c-.261.286-1 .976-1 2.38 0 1.405 1.023 2.761 1.166 2.952.143.19 2.012 3.07 4.873 4.305 2.117.913 2.822.953 3.863.799 1.002-.148 2.032-.519 2.477-1.127.445-.608.642-1.258.547-1.492-.095-.234-.357-.376-.642-.519z"/>
        </svg>
      </a>
    </footer>
  );
};

export default Footer;
