import React from 'react';
import { motion } from 'framer-motion';

const Wishlist = () => {
  return (
    <motion.div 
      className="page-container container section"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.4 }}
    >
      <h1 className="text-center">YOUR WISHLIST</h1>
      <div className="gold-line-short mx-auto" style={{ marginBottom: '2rem' }}></div>
      
      <div style={{ textAlign: 'center', padding: '4rem', background: '#fff', borderRadius: '2px' }}>
        <p>Your wishlist functionality is coming soon.</p>
      </div>
    </motion.div>
  );
};

export default Wishlist;
