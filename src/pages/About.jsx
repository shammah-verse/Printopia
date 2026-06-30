import React, { useEffect } from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import './About.css';

const About = () => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="about-page">
      {/* Hero Section */}
      <section className="about-hero">
        <div className="about-hero-bg">
          <img src="https://placehold.co/1920x800/1a1f3a/d4a574?text=Our+Story" alt="Gallery Interior" />
          <div className="about-hero-overlay"></div>
        </div>
        <motion.div 
          className="container about-hero-content"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <h4 className="uppercase-spaced text-gold">The Printopia Vision</h4>
          <h1>OUR STORY</h1>
          <p className="tagline">Elevating authentic artistry on the global stage.</p>
        </motion.div>
      </section>

      {/* Artist Spotlight Section */}
      <section className="artist-spotlight section">
        <div className="container">
          <div className="spotlight-container">
            <motion.div 
              className="spotlight-image-col"
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7 }}
            >
              <div className="spotlight-frame">
                <img src="https://placehold.co/800x1000/234b3e/faf9f6?text=Artist+At+Work" alt="Artist at work" className="spotlight-img" />
                <div className="spotlight-badge">FEATURED ARTIST</div>
              </div>
            </motion.div>
            
            <motion.div 
              className="spotlight-content-col"
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7, delay: 0.2 }}
            >
              <h4 className="uppercase-spaced text-gold">A Hub for Creators</h4>
              <h2>EMPOWERING INDEPENDENT ARTISTS</h2>
              <div className="gold-line-short" style={{ margin: '1.5rem 0' }}></div>
              <p className="spotlight-bio" style={{ fontStyle: 'normal' }}>
                Printopia is a curated marketplace where art enthusiasts can discover and purchase original works from talented artists while supporting independent creativity. 
              </p>
              <p className="spotlight-desc">
                The platform also empowers creators with a dedicated commissions portal, enabling them to showcase their portfolios, accept custom requests, and build a sustainable business around their craft.
              </p>
              <Link to="/join" className="btn-secondary" style={{ marginTop: '2rem', display: 'inline-block' }}>JOIN AS AN ARTIST</Link>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="values-section section">
        <div className="container">
          <div className="section-header text-center">
            <h2>THE PRINTOPIA PROMISE</h2>
            <div className="gold-line-short mx-auto"></div>
            <p className="tagline mx-auto" style={{ maxWidth: '600px', marginTop: '1rem' }}>
              The core principles that guide our curation and define the gallery experience.
            </p>
          </div>
          
          <div className="values-grid">
            <motion.div 
              className="value-card"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
            >
              <div className="value-icon">
                <svg viewBox="0 0 24 24" width="30" height="30" stroke="currentColor" strokeWidth="2" fill="none">
                  <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"></path>
                </svg>
              </div>
              <h3>Guaranteed Authenticity</h3>
              <p>Every piece in our collection is strictly vetted and accompanied by a digitally-verifiable certificate of authenticity signed directly by the artist.</p>
            </motion.div>
            
            <motion.div 
              className="value-card"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.15 }}
            >
              <div className="value-icon">
                <svg viewBox="0 0 24 24" width="30" height="30" stroke="currentColor" strokeWidth="2" fill="none">
                  <circle cx="12" cy="12" r="10"></circle>
                  <line x1="2" y1="12" x2="22" y2="12"></line>
                  <path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"></path>
                </svg>
              </div>
              <h3>Global Accessibility</h3>
              <p>We bridge the gap between contemporary artists and international collectors with fully-insured, white-glove complimentary shipping worldwide.</p>
            </motion.div>
            
            <motion.div 
              className="value-card"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.3 }}
            >
              <div className="value-icon">
                <svg viewBox="0 0 24 24" width="30" height="30" stroke="currentColor" strokeWidth="2" fill="none">
                  <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"></path>
                  <circle cx="9" cy="7" r="4"></circle>
                  <path d="M23 21v-2a4 4 0 0 0-3-3.87"></path>
                  <path d="M16 3.13a4 4 0 0 1 0 7.75"></path>
                </svg>
              </div>
              <h3>Artist Empowerment</h3>
              <p>Printopia operates on a fair-trade model, ensuring that the majority of every acquisition goes directly to empowering the artists and their local communities.</p>
            </motion.div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default About;
