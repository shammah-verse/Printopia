import React from 'react';
import { Link } from 'react-router-dom';
import { useShop } from '../context/ShopContext';
import './Header.css';

const Header = () => {
  const { cart, wishlist } = useShop();
  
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
          <Link to="/commissions" className="nav-link">CUSTOM COMMISSIONS</Link>
          <Link to="/about" className="nav-link">ABOUT</Link>
          <Link to="/contact" className="nav-link">CONTACT</Link>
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
        </div>
      </div>
      <div className="header-accent"></div>
    </header>
  );
};

export default Header;
