import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import './Commissions.css'; // Reuse premium form styles

const JoinArtist = () => {
  const navigate = useNavigate();
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <div className="commissions-page">
      <section className="commissions-hero">
        <div className="commissions-hero-bg">
          <img src="https://placehold.co/1920x800/2d5f4f/d4a574?text=Artist+Network" alt="Artist Network" />
          <div className="commissions-hero-overlay"></div>
        </div>
        <motion.div 
          className="container commissions-hero-content"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <h4 className="uppercase-spaced text-gold">Join Printopia</h4>
          <h1>SELL YOUR ART</h1>
          <p className="tagline">Showcase your portfolio, accept custom commissions, and build a sustainable business around your craft.</p>
        </motion.div>
      </section>

      <section className="commissions-form-section section">
        <div className="container" style={{ maxWidth: '800px' }}>
          {submitted ? (
            <motion.div 
              className="success-message glass-panel"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
            >
              <svg viewBox="0 0 24 24" width="48" height="48" stroke="var(--accent-gold)" strokeWidth="1.5" fill="none" style={{ marginBottom: '1rem' }}>
                <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"></path>
                <polyline points="22 4 12 14.01 9 11.01"></polyline>
              </svg>
              <h2>Application Received</h2>
              <p>Thank you for your interest in joining Printopia. Our curation team will review your portfolio and be in touch soon.</p>
              <button className="btn-primary" onClick={() => navigate('/')} style={{ marginTop: '2rem' }}>
                RETURN TO HOME
              </button>
            </motion.div>
          ) : (
            <form className="premium-form glass-panel" onSubmit={handleSubmit}>
              <div className="form-header">
                <h2>Artist Application</h2>
                <p>Tell us about your creative journey.</p>
                <div className="gold-line-short mx-auto"></div>
              </div>

              <div className="form-group" style={{ marginBottom: '2rem' }}>
                <input type="text" placeholder=" " required />
                <label>Full Name</label>
              </div>

              <div className="form-row">
                <div className="form-group">
                  <input type="email" placeholder=" " required />
                  <label>Email Address</label>
                </div>
                <div className="form-group">
                  <input type="tel" placeholder=" " required />
                  <label>Phone Number</label>
                </div>
              </div>

              <div className="form-group" style={{ marginBottom: '2rem' }}>
                <input type="url" placeholder=" " required />
                <label>Portfolio Link (Website, Instagram, etc.)</label>
              </div>

              <div className="form-group" style={{ marginBottom: '2rem' }}>
                <select className="w-100" style={{ background: 'transparent', border: 'none', borderBottom: '1px solid var(--border-color)', padding: '1rem 0 0.5rem', color: 'var(--text-dark)', outline: 'none' }} required defaultValue="">
                  <option value="" disabled style={{ color: '#000' }}>Primary Medium</option>
                  <option value="Painting" style={{ color: '#000' }}>Painting / Fine Art</option>
                  <option value="Photography" style={{ color: '#000' }}>Photography</option>
                  <option value="Digital" style={{ color: '#000' }}>Digital Illustration</option>
                  <option value="Mixed Media" style={{ color: '#000' }}>Mixed Media</option>
                </select>
              </div>

              <div className="form-group" style={{ marginBottom: '3rem' }}>
                <textarea rows="4" placeholder=" " required></textarea>
                <label>Artist Bio / Statement</label>
              </div>

              <button type="submit" className="btn-primary w-100">SUBMIT APPLICATION</button>
            </form>
          )}
        </div>
      </section>
    </div>
  );
};

export default JoinArtist;
