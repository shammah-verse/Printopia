import React, { useEffect } from 'react';
import { motion } from 'framer-motion';
import { useLocation, useNavigate, Link } from 'react-router-dom';
import { useShop } from '../context/ShopContext';

const Receipt = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const { clearCart } = useShop();
  const orderData = location.state?.orderData;

  useEffect(() => {
    if (!orderData) {
      navigate('/cart');
    } else {
      // Clear cart once order is successful
      clearCart();
    }
  }, [orderData, navigate, clearCart]);

  if (!orderData) return null;

  const handlePrint = () => {
    window.print();
  };

  return (
    <motion.div 
      className="page-container"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.4 }}
    >
      <div className="container section" style={{ maxWidth: '800px', margin: '0 auto' }}>
        
        {/* Receipt Card */}
        <div className="glass-panel" style={{ padding: '4rem', position: 'relative' }}>
          
          {/* Success Icon */}
          <div style={{ textAlign: 'center', marginBottom: '2rem' }}>
            <svg viewBox="0 0 24 24" width="64" height="64" stroke="var(--accent-gold)" strokeWidth="1.5" fill="none">
              <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"></path>
              <polyline points="22 4 12 14.01 9 11.01"></polyline>
            </svg>
          </div>

          <h1 className="text-center" style={{ fontSize: '2.5rem', marginBottom: '0.5rem' }}>ORDER CONFIRMED</h1>
          <p className="text-center tagline" style={{ marginBottom: '3rem' }}>Thank you for your acquisition.</p>
          <div className="gold-line-short mx-auto" style={{ marginBottom: '3rem' }}></div>

          <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '3rem', borderBottom: '1px solid var(--text-muted)', paddingBottom: '1.5rem' }}>
            <div>
              <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem', marginBottom: '0.2rem' }}>Order Number</p>
              <p style={{ fontFamily: 'var(--font-heading)', fontSize: '1.2rem', color: 'var(--text-dark)' }}>{orderData.orderId}</p>
            </div>
            <div style={{ textAlign: 'right' }}>
              <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem', marginBottom: '0.2rem' }}>Date</p>
              <p style={{ fontFamily: 'var(--font-heading)', fontSize: '1.2rem', color: 'var(--text-dark)' }}>
                {new Date().toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })}
              </p>
            </div>
          </div>

          <div style={{ marginBottom: '3rem' }}>
            <h3 style={{ marginBottom: '1.5rem', color: 'var(--text-dark)' }}>Order Details</h3>
            {orderData.cart.map(item => (
              <div key={item.id} style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '1rem', paddingBottom: '1rem', borderBottom: '1px dashed rgba(0,0,0,0.1)' }}>
                <div>
                  <p style={{ color: 'var(--text-dark)', fontWeight: '500' }}>{item.title}</p>
                  <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}>{item.artist} &middot; Qty: {item.quantity}</p>
                </div>
                <div style={{ color: 'var(--text-dark)' }}>
                  {item.price * item.quantity} USD
                </div>
              </div>
            ))}
          </div>

          <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.5rem' }}>
            <span style={{ color: 'var(--text-muted)' }}>Subtotal</span>
            <span style={{ color: 'var(--text-dark)' }}>{orderData.subtotal} USD</span>
          </div>
          <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '1.5rem' }}>
            <span style={{ color: 'var(--text-muted)' }}>Shipping</span>
            <span style={{ color: 'var(--text-dark)' }}>{orderData.shipping === 0 ? 'Complimentary' : `${orderData.shipping} USD`}</span>
          </div>
          <div className="gold-line" style={{ margin: '1.5rem 0' }}></div>
          <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '1.4rem', fontWeight: '600', color: 'var(--text-dark)' }}>
            <span>Total Paid</span>
            <span>{orderData.total} USD</span>
          </div>
        </div>

        {/* Action Buttons (Hidden on Print) */}
        <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center', marginTop: '3rem' }} className="no-print">
          <button onClick={handlePrint} className="btn-secondary" style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <svg viewBox="0 0 24 24" width="18" height="18" stroke="currentColor" strokeWidth="2" fill="none">
              <polyline points="6 9 6 2 18 2 18 9"></polyline>
              <path d="M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2"></path>
              <rect x="6" y="14" width="12" height="8"></rect>
            </svg>
            DOWNLOAD RECEIPT
          </button>
          <Link to="/gallery" className="btn-primary">
            RETURN TO GALLERY
          </Link>
        </div>

      </div>
      
      {/* CSS to hide elements when printing */}
      <style>{`
        @media print {
          body * {
            visibility: hidden;
          }
          .glass-panel, .glass-panel * {
            visibility: visible;
          }
          .glass-panel {
            position: absolute;
            left: 0;
            top: 0;
            width: 100%;
            border: none;
            box-shadow: none;
            padding: 0 !important;
          }
          .no-print {
            display: none !important;
          }
        }
      `}</style>
    </motion.div>
  );
};

export default Receipt;
