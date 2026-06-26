import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { useShop } from '../context/ShopContext';
import ProductCard from '../components/ProductCard';

const Wishlist = () => {
  const { wishlist } = useShop();

  return (
    <motion.div 
      className="page-container container section"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.4 }}
    >
      <h1 className="text-center">YOUR WISHLIST</h1>
      <div className="gold-line-short mx-auto" style={{ marginBottom: '3rem' }}></div>
      
      {wishlist.length === 0 ? (
        <div className="empty-state" style={{ textAlign: 'center', padding: '4rem 2rem', backgroundColor: 'var(--bg-cream)' }}>
          <svg viewBox="0 0 24 24" width="64" height="64" stroke="var(--accent-gold)" strokeWidth="1.5" fill="none">
            <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"></path>
          </svg>
          <h2 style={{ marginTop: '1.5rem', marginBottom: '1rem' }}>Your wishlist is empty</h2>
          <p style={{ color: '#666', marginBottom: '2rem' }}>Save your favorite pieces here while you browse.</p>
          <Link to="/gallery" className="btn-primary">EXPLORE GALLERY</Link>
        </div>
      ) : (
        <div className="product-grid">
          {wishlist.map(product => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      )}
    </motion.div>
  );
};

export default Wishlist;
