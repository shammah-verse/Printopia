import React from 'react';
import { motion } from 'framer-motion';

const Gallery = () => {
  return (
    <motion.div 
      className="page-container container section"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
    >
      <h1 className="text-center">CURATED GALLERY</h1>
      <div className="gold-line-short" style={{ margin: '0 auto 2rem auto' }}></div>
      <p className="text-center" style={{ marginBottom: '3rem' }}>Explore our extensive collection of authentic African art.</p>
      
      {/* Filters and Grid will go here in the next iteration */}
      <div style={{ textAlign: 'center', padding: '4rem', background: '#fff', borderRadius: '2px' }}>
        <p>Full gallery features and product grids coming soon.</p>
      </div>
    </motion.div>
  );
};

export default Gallery;
