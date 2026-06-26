import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { useShop } from '../context/ShopContext';
import ProductCard from '../components/ProductCard';
import './Cart.css';

// Mock similar products for the upsell section
const similarProducts = [
  {
    id: 'art-sim-01',
    title: 'Echoes of the Ancestors',
    artist: 'Chidi Eze',
    category: 'Original Painting',
    price: 340,
    currency: 'USD',
    inStock: true,
    images: ['https://placehold.co/600x800/111524/e5b97d?text=Echoes']
  },
  {
    id: 'art-sim-02',
    title: 'Golden Sands',
    artist: 'Amara Okafor',
    category: 'Limited Edition',
    price: 280,
    currency: 'USD',
    inStock: true,
    images: ['https://placehold.co/600x800/234b3e/faf9f6?text=Sands']
  },
  {
    id: 'art-sim-03',
    title: 'Urban Rhythm',
    artist: 'Kwame Mensah',
    category: 'Photography',
    price: 190,
    currency: 'USD',
    inStock: false,
    images: ['https://placehold.co/600x800/0a0d16/ffffff?text=Rhythm']
  }
];

const Cart = () => {
  const { cart, updateCartQuantity, removeFromCart } = useShop();

  const subtotal = cart.reduce((total, item) => total + (item.price * item.quantity), 0);
  const shipping = subtotal > 0 ? 50 : 0;
  const total = subtotal + shipping;

  return (
    <motion.div 
      className="page-container"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.4 }}
    >
      <div className="container section">
        <h1 className="text-center" style={{ fontSize: '2.5rem', marginBottom: '0.5rem' }}>YOUR CURATION</h1>
        <p className="text-center tagline" style={{ marginBottom: '3rem' }}>Review your selected pieces.</p>
        <div className="gold-line-short mx-auto" style={{ marginBottom: '4rem' }}></div>
        
        {cart.length === 0 ? (
          <div className="empty-state glass-panel">
            <svg viewBox="0 0 24 24" width="64" height="64" stroke="var(--accent-gold)" strokeWidth="1" fill="none">
              <path d="M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z"></path>
              <line x1="3" y1="6" x2="21" y2="6"></line>
              <path d="M16 10a4 4 0 0 1-8 0"></path>
            </svg>
            <h2 style={{ marginTop: '1.5rem', marginBottom: '1rem', fontFamily: 'var(--font-heading)' }}>Your curation is currently empty.</h2>
            <p style={{ color: 'var(--text-muted)', marginBottom: '3rem', fontFamily: 'var(--font-body)' }}>Discover authentic pieces to begin your collection.</p>
            <Link to="/gallery" className="btn-primary">EXPLORE GALLERY</Link>
          </div>
        ) : (
          <div className="cart-content">
            <div className="cart-items">
              <div className="cart-header uppercase-spaced">
                <span>Artwork</span>
                <span>Qty</span>
                <span>Total</span>
              </div>
              {cart.map(item => (
                <div key={item.id} className="cart-item">
                  <div className="cart-item-product">
                    <div className="cart-img-wrapper">
                      <img src={item.images[0]} alt={item.title} className="cart-item-img" />
                    </div>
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
            
            <div className="cart-summary glass-panel">
              <h3 className="uppercase-spaced" style={{ borderBottom: '1px solid rgba(0,0,0,0.1)', paddingBottom: '1rem', marginBottom: '2rem' }}>INVOICE SUMMARY</h3>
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
              <Link to="/checkout" style={{ width: '100%', marginTop: '3rem', display: 'block', textAlign: 'center' }} className="btn-primary">
                PROCEED TO SECURE CHECKOUT
              </Link>
              <p style={{ textAlign: 'center', marginTop: '1.5rem', fontSize: '0.75rem', color: 'var(--text-muted)', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.5rem' }}>
                <svg viewBox="0 0 24 24" width="12" height="12" stroke="currentColor" strokeWidth="2" fill="none"><rect x="3" y="11" width="18" height="11" rx="2" ry="2"></rect><path d="M7 11V7a5 5 0 0 1 10 0v4"></path></svg>
                Encrypted Checkout
              </p>
            </div>
          </div>
        )}
      </div>

      {/* Similar Products Section */}
      <div className="similar-products-section">
        <div className="container" style={{ padding: '6rem var(--spacing-lg)' }}>
          <h2 className="text-center" style={{ fontSize: '2rem' }}>YOU MAY ALSO LIKE</h2>
          <div className="gold-line-short mx-auto" style={{ marginBottom: '4rem' }}></div>
          <div className="product-grid">
            {similarProducts.map(product => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </div>
      </div>
    </motion.div>
  );
};

export default Cart;
