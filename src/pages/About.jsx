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
              <h4 className="uppercase-spaced text-gold">Behind the Canvas</h4>
              <h2>MEET AMARA OKAFOR</h2>
              <div className="gold-line-short" style={{ margin: '1.5rem 0' }}></div>
              <p className="spotlight-bio">
                "My work is a bridge between the ancient traditions of my ancestors and the pulsating rhythm of modern life. I paint to preserve our stories, translating oral histories into vivid, tangible textures."
              </p>
              <p className="spotlight-desc">
                Amara's award-winning portfolio explores themes of identity, diaspora, and resilience. Using a mixture of acrylics, natural earth pigments, and gold leaf, her pieces bring warmth and profound cultural narrative to any contemporary space.
              </p>
              <Link to="/artists" className="btn-secondary" style={{ marginTop: '2rem', display: 'inline-block' }}>EXPLORE HER COLLECTION</Link>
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
