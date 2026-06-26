import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { useShop } from '../context/ShopContext';
import './Cart.css';

const Cart = () => {
  const { cart, updateCartQuantity, removeFromCart } = useShop();

  const subtotal = cart.reduce((total, item) => total + (item.price * item.quantity), 0);
  const shipping = subtotal > 0 ? 50 : 0; // Flat mock shipping rate
  const total = subtotal + shipping;

  return (
    <motion.div 
      className="page-container container section"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.4 }}
    >
      <h1 className="text-center">YOUR CART</h1>
      <div className="gold-line-short mx-auto" style={{ marginBottom: '3rem' }}></div>
      
      {cart.length === 0 ? (
        <div className="empty-state">
          <svg viewBox="0 0 24 24" width="64" height="64" stroke="var(--accent-gold)" strokeWidth="1.5" fill="none">
            <path d="M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z"></path>
            <line x1="3" y1="6" x2="21" y2="6"></line>
            <path d="M16 10a4 4 0 0 1-8 0"></path>
          </svg>
          <h2 style={{ marginTop: '1.5rem', marginBottom: '1rem' }}>Your cart is empty</h2>
          <p style={{ color: '#666', marginBottom: '2rem' }}>Discover authentic African art in our gallery.</p>
          <Link to="/gallery" className="btn-primary">EXPLORE GALLERY</Link>
        </div>
      ) : (
        <div className="cart-content">
          <div className="cart-items">
            <div className="cart-header">
              <span>Product</span>
              <span>Quantity</span>
              <span>Total</span>
            </div>
            {cart.map(item => (
              <div key={item.id} className="cart-item">
                <div className="cart-item-product">
                  <img src={item.images[0]} alt={item.title} className="cart-item-img" />
                  <div>
                    <Link to={`/product/${item.id}`} className="cart-item-title">{item.title}</Link>
                    <p className="cart-item-artist">{item.artist}</p>
                    <p className="cart-item-price">{item.price} {item.currency}</p>
                    <button className="cart-item-remove" onClick={() => removeFromCart(item.id)}>Remove</button>
                  </div>
                </div>
                
                <div className="cart-item-quantity">
                  <button 
                    onClick={() => updateCartQuantity(item.id, item.quantity - 1)}
                    disabled={item.quantity <= 1}
                  >-</button>
                  <span>{item.quantity}</span>
                  <button onClick={() => updateCartQuantity(item.id, item.quantity + 1)}>+</button>
                </div>
                
                <div className="cart-item-total">
                  {item.price * item.quantity} {item.currency}
                </div>
              </div>
            ))}
          </div>
          
          <div className="cart-summary">
            <h3>ORDER SUMMARY</h3>
            <div className="summary-row">
              <span>Subtotal</span>
              <span>{subtotal} USD</span>
            </div>
            <div className="summary-row">
              <span>Estimated Shipping</span>
              <span>{shipping} USD</span>
            </div>
            <div className="gold-line" style={{ margin: '1rem 0' }}></div>
            <div className="summary-row summary-total">
              <span>Total</span>
              <span>{total} USD</span>
            </div>
            <button className="btn-primary" style={{ width: '100%', marginTop: '2rem' }}>
              PROCEED TO CHECKOUT
            </button>
          </div>
        </div>
      )}
    </motion.div>
  );
};

export default Cart;
