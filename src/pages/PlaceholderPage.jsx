import React, { useEffect } from 'react';
import { motion } from 'framer-motion';

const PlaceholderPage = ({ title, description }) => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <motion.div 
      className="page-container container section"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.4 }}
    >
      <div style={{ textAlign: 'center', padding: '6rem 2rem', background: 'var(--bg-cream)', borderRadius: '2px', border: '1px solid rgba(0,0,0,0.05)' }}>
        <h1 className="uppercase-spaced" style={{ marginBottom: '1.5rem', color: 'var(--primary-dark)' }}>{title}</h1>
        <div className="gold-line-short mx-auto" style={{ marginBottom: '2rem' }}></div>
        <p style={{ color: 'var(--text-muted)', maxWidth: '600px', margin: '0 auto' }}>
          {description || "This page is currently under construction. Check back soon for updates."}
        </p>
      </div>
    </motion.div>
  );
};

export default PlaceholderPage;
