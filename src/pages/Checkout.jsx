import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { useShop } from '../context/ShopContext';
import './Cart.css'; // Reuse cart styles
import './Commissions.css'; // Premium form styles

const Checkout = () => {
  const { cart, clearCart } = useShop();
  const navigate = useNavigate();
  const [isProcessing, setIsProcessing] = useState(false);
  const [paymentMethod, setPaymentMethod] = useState('card');
  const [phoneNumber, setPhoneNumber] = useState('');

  const handleWhatsAppOrder = () => {
    const text = `Hello Printopia, I would like to place an order.\n\nOrder Details:\n${cart.map(item => `${item.quantity}x ${item.title}`).join('\n')}\n\nTotal: ${total} USD`;
    window.open(`https://wa.me/254700000000?text=${encodeURIComponent(text)}`, '_blank');
  };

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
              
              <div className="form-group" style={{ marginBottom: '2rem' }}>
                <select 
                  value={paymentMethod} 
                  onChange={(e) => setPaymentMethod(e.target.value)}
                  className="w-100"
                  style={{ background: 'transparent', border: 'none', borderBottom: '1px solid var(--text-muted)', padding: '1rem 0 0.5rem', color: 'var(--text-dark)', outline: 'none', cursor: 'pointer', fontFamily: 'var(--font-body)', fontSize: '1rem' }}
                >
                  <option value="card" style={{ color: '#000' }}>Credit / Debit Card</option>
                  <option value="stripe" style={{ color: '#000' }}>Stripe</option>
                  <option value="mpesa" style={{ color: '#000' }}>M-Pesa</option>
                </select>
                <label className="active-label" style={{ top: '-0.5rem', fontSize: '0.75rem', color: 'var(--accent-gold)' }}>Payment Method</label>
              </div>

              {paymentMethod === 'card' && (
                <>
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
                </>
              )}

              {paymentMethod === 'stripe' && (
                <div style={{ padding: '1.5rem', background: 'rgba(0,0,0,0.03)', borderRadius: '8px', textAlign: 'center', marginBottom: '1.5rem' }}>
                  <p style={{ color: 'var(--text-muted)' }}>You will be securely redirected to Stripe to complete your payment.</p>
                </div>
              )}

              {paymentMethod === 'mpesa' && (
                <div className="form-group">
                  <input type="tel" placeholder=" " required value={phoneNumber} onChange={(e) => setPhoneNumber(e.target.value)} />
                  <label>M-Pesa Phone Number (e.g. 254700000000)</label>
                </div>
              )}

              <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem', marginTop: '3rem' }}>
                <button 
                  type="submit" 
                  className="btn-primary" 
                  style={{ width: '100%' }}
                  disabled={isProcessing}
                >
                  {isProcessing ? 'PROCESSING...' : `PAY ${total} USD`}
                </button>

                <button 
                  type="button" 
                  onClick={handleWhatsAppOrder}
                  className="btn-secondary" 
                  style={{ width: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.5rem', background: '#25D366', color: '#fff', border: 'none' }}
                >
                  <svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor">
                    <path d="M12.031 0C5.39 0 0 5.391 0 12.031c0 2.652.84 5.187 2.42 7.23L.72 24l4.908-1.688A11.964 11.964 0 0 0 12.031 24c6.64 0 12.03-5.391 12.03-12.031C24.062 5.39 18.672 0 12.031 0zm.012 21.996a9.982 9.982 0 0 1-5.112-1.406l-.366-.217-3.8.1.998-3.705-.239-.38a9.962 9.962 0 0 1-1.524-5.319c0-5.503 4.478-9.98 9.98-9.98 2.666 0 5.172 1.039 7.056 2.925a9.96 9.96 0 0 1 2.92 7.055c0 5.502-4.48 9.981-9.983 9.981l.07-.054zm5.474-7.48c-.3-.15-1.775-.877-2.05-.978-.276-.1-.476-.15-.676.15-.2.3-.776.977-.95 1.176-.176.2-.35.226-.65.076-.3-.15-1.267-.467-2.414-1.487-.89-.79-1.498-1.774-1.673-2.074-.176-.3-.018-.462.132-.612.135-.135.3-.3.45-.45.15-.15.2-.25.3-.418.1-.168.05-.318-.025-.468-.075-.15-.676-1.626-.926-2.226-.24-.585-.487-.506-.676-.515-.175-.01-.375-.01-.575-.01s-.526.076-.8.376c-.276.3-1.052 1.027-1.052 2.503 0 1.477 1.077 2.903 1.227 3.103.15.2 2.115 3.228 5.122 4.526 2.227.96 2.966 1.002 4.062.84 1.054-.155 2.137-.545 2.605-1.185.47-.64.676-1.325.576-1.57-.1-.25-.375-.4-.675-.55l-.01.01z"></path>
                  </svg>
                  ORDER ON WHATSAPP
                </button>
              </div>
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
