import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import ProductCard from '../components/ProductCard';
import './Home.css';

// Sample mock data for featured collections
const featuredProducts = [
  {
    id: "art-001",
    title: "Maasai Heritage II",
    artist: "Amara Okafor",
    category: "Original Painting",
    price: 450,
    currency: "USD",
    inStock: true,
    images: ["https://placehold.co/600x800/1a1f3a/d4a574?text=Artwork+1"]
  },
  {
    id: "art-002",
    title: "Desert Sunset",
    artist: "Chidi Eze",
    category: "Limited Edition",
    price: 320,
    currency: "USD",
    inStock: true,
    images: ["https://placehold.co/600x800/2d5f4f/FFF?text=Artwork+2"]
  },
  {
    id: "art-003",
    title: "Rhythm of the Drums",
    artist: "Nneka Diallo",
    category: "Custom Piece",
    price: 850,
    currency: "USD",
    inStock: false,
    images: ["https://placehold.co/600x800/d4a574/1a1f3a?text=Artwork+3"]
  },
  {
    id: "art-004",
    title: "Ancestral Voices",
    artist: "Amara Okafor",
    category: "Original Painting",
    price: 500,
    currency: "USD",
    inStock: true,
    images: ["https://placehold.co/600x800/1a1f3a/FFF?text=Artwork+4"]
  }
];

const Home = () => {
  return (
    <div className="home-page">
      {/* Hero Section */}
      <section className="hero bg-dark">
        <div className="container hero-container">
          <motion.div 
            className="hero-content"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <h1>CELEBRATE AFRICAN CULTURE THROUGH ART</h1>
            <div className="gold-line-short"></div>
            <p className="tagline">Handcrafted, authentic pieces with stories to tell. Direct from visionary artists across Africa.</p>
            <div className="hero-ctas">
              <Link to="/gallery" className="btn-primary">EXPLORE COLLECTION</Link>
            </div>
          </motion.div>
          <motion.div 
            className="hero-image-wrapper"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1 }}
          >
            <img src="https://placehold.co/800x1000/2d5f4f/d4a574?text=Featured+Art" alt="Featured African Art" className="hero-image" />
          </motion.div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="why-choose-us section">
        <div className="container">
          <div className="section-header text-center">
            <h2>WHY CHOOSE US</h2>
            <div className="gold-line-short mx-auto"></div>
          </div>
          
          <div className="features-grid">
            <motion.div 
              className="feature-card"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ delay: 0.1 }}
            >
              <div className="feature-icon">
                <svg viewBox="0 0 24 24" width="32" height="32" stroke="var(--accent-gold)" strokeWidth="2" fill="none">
                  <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"></path>
                </svg>
              </div>
              <h3>Authentic Heritage</h3>
              <p>Each piece celebrates African traditions, created by artists honoring cultural significance.</p>
            </motion.div>
            
            <motion.div 
              className="feature-card"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ delay: 0.2 }}
            >
              <div className="feature-icon">
                <svg viewBox="0 0 24 24" width="32" height="32" stroke="var(--accent-gold)" strokeWidth="2" fill="none">
                  <path d="M12 19l7-7 3 3-7 7-3-3z"></path>
                  <path d="M18 13l-1.5-7.5L2 2l3.5 14.5L13 18l5-5z"></path>
                  <path d="M2 2l7.586 7.586"></path>
                  <circle cx="11" cy="11" r="2"></circle>
                </svg>
              </div>
              <h3>Custom Commissions</h3>
              <p>Work directly with artists to create personalized pieces reflecting your vision and style.</p>
            </motion.div>
            
            <motion.div 
              className="feature-card"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ delay: 0.3 }}
            >
              <div className="feature-icon">
                <svg viewBox="0 0 24 24" width="32" height="32" stroke="var(--accent-gold)" strokeWidth="2" fill="none">
                  <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"></polygon>
                </svg>
              </div>
              <h3>Quality & Craftsmanship</h3>
              <p>Premium materials and meticulous attention to detail in every artwork.</p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Featured Collections */}
      <section className="featured-collections section bg-light">
        <div className="container">
          <div className="section-header">
            <h2>CURATED COLLECTIONS</h2>
            <div className="gold-line-short"></div>
          </div>
          
          <motion.div 
            className="product-grid"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6, staggerChildren: 0.1 }}
          >
            {featuredProducts.map(product => (
              <ProductCard key={product.id} product={product} />
            ))}
          </motion.div>
          
          <div className="text-center" style={{ marginTop: '3rem' }}>
            <Link to="/gallery" className="btn-secondary">VIEW FULL GALLERY</Link>
          </div>
        </div>
      </section>
      
      {/* CTA Section */}
      <section className="cta-section-premium">
        <div className="cta-premium-bg">
          <img src="https://placehold.co/1920x800/111524/e5b97d?text=Authentic+African+Art" alt="African Art Background" />
          <div className="cta-overlay"></div>
        </div>
        
        <div className="container cta-container-premium">
          <motion.div 
            className="cta-glass-card"
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, ease: "easeOut" }}
          >
            <div className="cta-icon">
              <svg viewBox="0 0 24 24" width="32" height="32" stroke="var(--accent-gold)" strokeWidth="1.5" fill="none">
                <circle cx="12" cy="12" r="10"></circle>
                <polygon points="16.24 7.76 14.12 14.12 7.76 16.24 9.88 9.88 16.24 7.76"></polygon>
              </svg>
            </div>
            <h2>DISCOVER AUTHENTIC<br/>AFRICAN ART</h2>
            <div className="gold-line-short mx-auto" style={{ margin: '1.5rem auto' }}></div>
            <p className="tagline">Explore our curated gallery of premium artworks or commission a personalized masterpiece that reflects your vision.</p>
            
            <div className="cta-buttons">
              <Link to="/gallery" className="btn-primary">SHOP THE GALLERY</Link>
              <Link to="/commissions" className="btn-secondary">SCHEDULE CONSULTATION</Link>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
};

export default Home;
