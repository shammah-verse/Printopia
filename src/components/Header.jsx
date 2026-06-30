import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { useShop } from '../context/ShopContext';
import { useTheme } from '../context/ThemeContext';
import './Header.css';

const Header = () => {
  const { cart, wishlist } = useShop();
  const { theme, toggleTheme } = useTheme();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const location = useLocation();

  // Close mobile menu on route change
  useEffect(() => {
    setIsMobileMenuOpen(false);
  }, [location.pathname]);
  
  const cartItemCount = cart.reduce((total, item) => total + item.quantity, 0);
  const wishlistItemCount = wishlist.length;

  return (
    <header className="header">
      <div className="header-container container">
        <div className="logo-container">
          <Link to="/" className="logo">Printopia</Link>
        </div>

        <nav className="nav-center">
          <Link to="/" className="nav-link">HOME</Link>
          <Link to="/gallery" className="nav-link">GALLERY</Link>
          <Link to="/commissions" className="nav-link">CUSTOM ART</Link>
          <Link to="/about" className="nav-link">ABOUT</Link>
          <Link to="/contact" className="nav-link">CONTACT</Link>
          <Link to="/join" className="nav-link" style={{ color: 'var(--accent-gold)' }}>SELL YOUR ART</Link>
        </nav>
        
        <div className="nav-right">
          <Link to="/wishlist" className="icon-btn" aria-label="Wishlist">
            <div className="icon-wrapper">
              <svg viewBox="0 0 24 24" width="24" height="24" stroke="currentColor" strokeWidth="2" fill="none">
                <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"></path>
              </svg>
              {wishlistItemCount > 0 && <span className="icon-badge">{wishlistItemCount}</span>}
            </div>
          </Link>
          <Link to="/cart" className="icon-btn" aria-label="Cart">
            <div className="icon-wrapper">
              <svg viewBox="0 0 24 24" width="24" height="24" stroke="currentColor" strokeWidth="2" fill="none">
                <path d="M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z"></path>
                <line x1="3" y1="6" x2="21" y2="6"></line>
                <path d="M16 10a4 4 0 0 1-8 0"></path>
              </svg>
              {cartItemCount > 0 && <span className="icon-badge">{cartItemCount}</span>}
            </div>
          </Link>

          <button onClick={toggleTheme} className="theme-toggle-btn" aria-label="Toggle Theme">
            <AnimatePresence mode="wait">
              {theme === 'dark' ? (
                <motion.svg 
                  key="moon"
                  initial={{ rotate: -90, opacity: 0 }}
                  animate={{ rotate: 0, opacity: 1 }}
                  exit={{ rotate: 90, opacity: 0 }}
                  transition={{ duration: 0.2 }}
                  viewBox="0 0 24 24" width="24" height="24" stroke="currentColor" strokeWidth="2" fill="none"
                >
                  <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"></path>
                </motion.svg>
              ) : (
                <motion.svg 
                  key="sun"
                  initial={{ rotate: 90, opacity: 0 }}
                  animate={{ rotate: 0, opacity: 1 }}
                  exit={{ rotate: -90, opacity: 0 }}
                  transition={{ duration: 0.2 }}
                  viewBox="0 0 24 24" width="24" height="24" stroke="currentColor" strokeWidth="2" fill="none"
                >
                  <circle cx="12" cy="12" r="5"></circle>
                  <line x1="12" y1="1" x2="12" y2="3"></line>
                  <line x1="12" y1="21" x2="12" y2="23"></line>
                  <line x1="4.22" y1="4.22" x2="5.64" y2="5.64"></line>
                  <line x1="18.36" y1="18.36" x2="19.78" y2="19.78"></line>
                  <line x1="1" y1="12" x2="3" y2="12"></line>
                  <line x1="21" y1="12" x2="23" y2="12"></line>
                  <line x1="4.22" y1="19.78" x2="5.64" y2="18.36"></line>
                  <line x1="18.36" y1="5.64" x2="19.78" y2="4.22"></line>
                </motion.svg>
              )}
            </AnimatePresence>
          </button>

          <button className="mobile-menu-toggle" onClick={() => setIsMobileMenuOpen(true)}>
            <svg viewBox="0 0 24 24" width="28" height="28" stroke="currentColor" strokeWidth="2" fill="none">
              <line x1="3" y1="12" x2="21" y2="12"></line>
              <line x1="3" y1="6" x2="21" y2="6"></line>
              <line x1="3" y1="18" x2="21" y2="18"></line>
            </svg>
          </button>
        </div>
      </div>
      <div className="header-accent"></div>

      {/* Mobile Menu Drawer */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <>
            <motion.div 
              className="mobile-sidebar-overlay"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsMobileMenuOpen(false)}
            />
            <motion.div 
              className="mobile-sidebar"
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: "tween", duration: 0.3 }}
            >
              <button className="mobile-sidebar-close" onClick={() => setIsMobileMenuOpen(false)}>
                <svg viewBox="0 0 24 24" width="28" height="28" stroke="currentColor" strokeWidth="2" fill="none">
                  <line x1="18" y1="6" x2="6" y2="18"></line>
                  <line x1="6" y1="6" x2="18" y2="18"></line>
                </svg>
              </button>
              
              <nav className="mobile-nav">
                <Link to="/" className="mobile-nav-link">HOME</Link>
                <Link to="/gallery" className="mobile-nav-link">GALLERY</Link>
                <Link to="/commissions" className="mobile-nav-link">CUSTOM ART</Link>
                <Link to="/about" className="mobile-nav-link">ABOUT</Link>
                <Link to="/contact" className="mobile-nav-link">CONTACT</Link>
                <Link to="/join" className="mobile-nav-link" style={{ color: 'var(--accent-gold)' }}>SELL YOUR ART</Link>
              </nav>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </header>
  );
};

export default Header;
