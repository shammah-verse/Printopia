import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { useShop } from '../context/ShopContext';
import './Cart.css'; // Reuse cart styles

const Checkout = () => {
  const { cart, clearCart } = useShop();
  const navigate = useNavigate();
  const [isProcessing, setIsProcessing] = useState(false);

  const subtotal = cart.reduce((total, item) => total + (item.price * item.quantity), 0);
  const shipping = subtotal > 0 ? 50 : 0;
  const total = subtotal + shipping;

  const handleSubmit = (e) => {
    e.preventDefault();
    setIsProcessing(true);
    
    // Simulate payment processing
    setTimeout(() => {
      setIsProcessing(false);
      // We could clear the cart here: clearCart();
      // But we will leave it for now or assume checkout clears it
      navigate('/receipt', { state: { orderData: { cart, total, subtotal, shipping, orderId: 'PRT-' + Math.floor(100000 + Math.random() * 900000) } } });
    }, 2000);
  };

  if (cart.length === 0) {
    return (
      <div className="page-container container section" style={{ textAlign: 'center' }}>
        <h2>Your cart is empty</h2>
        <button onClick={() => navigate('/gallery')} className="btn-primary mt-2">Return to Gallery</button>
      </div>
    );
  }

  return (
    <motion.div 
      className="page-container"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.4 }}
    >
      <div className="container section">
        <h1 className="text-center" style={{ fontSize: '2.5rem', marginBottom: '0.5rem' }}>SECURE CHECKOUT</h1>
        <p className="text-center tagline" style={{ marginBottom: '3rem' }}>Complete your acquisition.</p>
        <div className="gold-line-short mx-auto" style={{ marginBottom: '4rem' }}></div>

        <div className="cart-content">
          <div className="cart-items">
            <form onSubmit={handleSubmit} className="premium-form glass-panel" style={{ padding: '3rem' }}>
              <h3 style={{ marginBottom: '2rem' }}>Shipping Information</h3>
              <div className="form-row">
                <div className="form-group">
                  <input type="text" placeholder=" " required />
                  <label>First Name</label>
                </div>
                <div className="form-group">
                  <input type="text" placeholder=" " required />
                  <label>Last Name</label>
                </div>
              </div>
              <div className="form-group">
                <input type="email" placeholder=" " required />
                <label>Email Address</label>
              </div>
              <div className="form-group">
                <input type="text" placeholder=" " required />
                <label>Street Address</label>
              </div>
              <div className="form-row">
                <div className="form-group">
                  <input type="text" placeholder=" " required />
                  <label>City</label>
                </div>
                <div className="form-group">
                  <input type="text" placeholder=" " required />
                  <label>Postal Code</label>
                </div>
              </div>
              
              <h3 style={{ marginTop: '3rem', marginBottom: '2rem' }}>Payment Details</h3>
              <div className="form-group">
                <input type="text" placeholder=" " required maxLength="19" />
                <label>Card Number</label>
              </div>
              <div className="form-row">
                <div className="form-group">
                  <input type="text" placeholder=" " required maxLength="5" />
                  <label>Expiry (MM/YY)</label>
                </div>
                <div className="form-group">
                  <input type="text" placeholder=" " required maxLength="4" />
                  <label>CVC</label>
                </div>
              </div>

              <button 
                type="submit" 
                className="btn-primary" 
                style={{ width: '100%', marginTop: '3rem' }}
                disabled={isProcessing}
              >
                {isProcessing ? 'PROCESSING...' : `PAY ${total} USD`}
              </button>
            </form>
          </div>
          
          <div className="cart-summary glass-panel">
            <h3 className="uppercase-spaced" style={{ borderBottom: '1px solid var(--text-muted)', paddingBottom: '1rem', marginBottom: '2rem' }}>ORDER SUMMARY</h3>
            <div style={{ marginBottom: '2rem' }}>
              {cart.map(item => (
                <div key={item.id} style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '1rem', fontSize: '0.9rem' }}>
                  <span style={{ color: 'var(--text-muted)' }}>{item.quantity}x {item.title}</span>
                  <span style={{ color: 'var(--text-dark)' }}>{item.price * item.quantity} USD</span>
                </div>
              ))}
            </div>
            <div className="summary-row">
              <span>Subtotal</span>
              <span>{subtotal} USD</span>
            </div>
            <div className="summary-row">
              <span>Shipping</span>
              <span>{shipping === 0 ? 'Complimentary' : `${shipping} USD`}</span>
            </div>
            <div className="gold-line" style={{ margin: '1.5rem 0' }}></div>
            <div className="summary-row summary-total">
              <span>TOTAL</span>
              <span>{total} USD</span>
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  );
};

export default Checkout;
