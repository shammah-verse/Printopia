import React from 'react';
import { motion } from 'framer-motion';

const Commissions = () => {
  return (
    <motion.div 
      className="page-container container section"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
    >
      <h1 className="text-center">CREATE YOUR MASTERPIECE</h1>
      <div className="gold-line-short" style={{ margin: '0 auto 2rem auto' }}></div>
      <p className="text-center" style={{ marginBottom: '3rem' }}>
        Work directly with our talented artists to create a personalized piece reflecting your vision and style.
      </p>
      
      <div style={{ textAlign: 'center', padding: '4rem', background: '#fff', borderRadius: '2px' }}>
        <p>Commission workflow and request form coming soon.</p>
      </div>
    </motion.div>
  );
};

export default Commissions;
