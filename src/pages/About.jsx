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
          <p className="tagline">Elevating authentic African artistry on the global stage.</p>
        </motion.div>
      </section>

      {/* Story Section */}
      <section className="section bg-light">
        <div className="container">
          <div className="story-grid">
            <motion.div 
              className="story-text"
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7 }}
            >
              <h2>PRESERVING HERITAGE<br/>THROUGH CANVAS</h2>
              <div className="gold-line-short" style={{ margin: '1.5rem 0' }}></div>
              <p>
                Founded in 2026, Printopia emerged from a profound desire to showcase the incredible depth, warmth, and resilience of African art to the world. We believe that every stroke of paint carries the heartbeat of our ancestors and the vibrant pulse of contemporary life.
              </p>
              <p>
                We travel across the continent to find master painters and emerging visionaries. By curating a strictly premium collection of original paintings and limited edition prints, we ensure that the stories of our diaspora are preserved in the most luxurious and enduring formats possible.
              </p>
              <div style={{ marginTop: '3rem' }}>
                <Link to="/gallery" className="btn-primary">EXPLORE THE COLLECTION</Link>
              </div>
            </motion.div>
            
            <motion.div 
              className="story-image-col"
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7, delay: 0.2 }}
            >
              <div className="story-image-wrapper">
                <img src="https://placehold.co/600x800/234b3e/faf9f6?text=Gallery+Curation" alt="Curating Art" className="story-img" />
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Curators Section */}
      <section className="curators-section section">
        <div className="container">
          <div className="section-header text-center">
            <h2>MEET THE CURATORS</h2>
            <div className="gold-line-short mx-auto"></div>
            <p className="tagline mx-auto" style={{ maxWidth: '600px', marginTop: '1rem' }}>
              The visionaries dedicated to sourcing the continent's finest artistic talent.
            </p>
          </div>
          
          <div className="curators-grid">
            <motion.div 
              className="curator-card"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
            >
              <img src="https://placehold.co/500x600/111524/e5b97d?text=Curator+1" alt="Folake Adeyemi" className="curator-img" />
              <div className="curator-info">
                <h3>Folake Adeyemi</h3>
                <p className="curator-role text-gold uppercase-spaced">Lead Curator & Founder</p>
              </div>
            </motion.div>
            
            <motion.div 
              className="curator-card"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
            >
              <img src="https://placehold.co/500x600/2d5f4f/faf9f6?text=Curator+2" alt="David Osei" className="curator-img" />
              <div className="curator-info">
                <h3>David Osei</h3>
                <p className="curator-role text-gold uppercase-spaced">Director of Acquisitions</p>
              </div>
            </motion.div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default About;
