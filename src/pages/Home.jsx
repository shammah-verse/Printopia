import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import ProductCard from '../components/ProductCard';
import './Home.css';

// Generate exactly 10 mock data products for featured collections
const generateFeaturedProducts = () => {
  const products = [];
  const artists = ["Amara Okafor", "Chidi Eze", "Nneka Diallo", "Kwame Mensah", "Zainab Ali"];
  const categories = ["Original Painting", "Limited Edition", "Custom Piece", "Photography"];
  
  for (let i = 1; i <= 10; i++) {
    products.push({
      id: `art-00${i}`,
      title: `Curated Masterpiece ${i}`,
      artist: artists[i % artists.length],
      category: categories[i % categories.length],
      price: 250 + (i * 25),
      currency: "USD",
      inStock: i % 4 !== 0,
      images: [`https://placehold.co/600x800/${i % 2 === 0 ? '1a1f3a' : '2d5f4f'}/FFF?text=Masterpiece+${i}`]
    });
  }
  return products;
};

const featuredProducts = generateFeaturedProducts();

const faqData = [
  {
    question: "Do you ship internationally?",
    answer: "Yes, we provide complimentary global shipping on all orders over $500. Each artwork is securely crated, fully insured, and tracked until it arrives safely at your door."
  },
  {
    question: "Are the artworks framed?",
    answer: "Original paintings are shipped rolled in secure tubes to protect the canvas, unless otherwise specified. Limited edition prints come unframed with a standard gallery-white border for easy framing."
  },
  {
    question: "How do custom commissions work?",
    answer: "You can schedule a consultation with one of our featured artists. We will discuss your vision, preferred medium, and dimensions. Once approved, the artist will create a bespoke piece specifically for your space."
  },
  {
    question: "What is your return policy?",
    answer: "We offer a 14-day return window for all non-commissioned pieces. The artwork must be returned in its original condition and packaging. Custom commissions are final sale."
  }
];

const Home = () => {
  const [activeFaq, setActiveFaq] = useState(null);

  const toggleFaq = (index) => {
    setActiveFaq(activeFaq === index ? null : index);
  };

  return (
    <div className="home-page">
      {/* Hero Section */}
      <section className="hero">
        <div className="hero-bg">
          <img src="https://placehold.co/1920x1080/111524/e5b97d?text=African+Art+Masterpieces" alt="African Art Background" />
          <div className="hero-overlay"></div>
        </div>
        <div className="container hero-container">
          
          <motion.div 
            className="hero-content"
            initial={{ opacity: 0, x: -40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            style={{ flex: 1, maxWidth: '600px' }}
          >
            <h1 className="hero-title">CELEBRATE AFRICAN CULTURE THROUGH ART</h1>
            <div className="gold-line-short hero-line"></div>
            <p className="tagline hero-subtitle">
              Handcrafted, authentic pieces with stories to tell. Direct from visionary artists across Africa.
            </p>
            <div className="hero-ctas">
              <Link to="/gallery" className="btn-primary">EXPLORE COLLECTION</Link>
              <Link to="/commissions" className="btn-secondary" style={{ borderColor: 'rgba(255,255,255,0.4)', color: '#fff' }}>CUSTOM ART</Link>
            </div>
          </motion.div>

          <motion.div 
            className="hero-image-wrapper"
            initial={{ opacity: 0, x: 40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <img 
              src="https://placehold.co/800x1000/2d5f4f/d4a574?text=Featured+Art" 
              alt="Featured African Art" 
              className="hero-image-floating"
            />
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

      {/* Interactive FAQ Section */}
      <section className="faq-section section bg-light">
        <div className="container">
          <div className="section-header text-center">
            <h2>FREQUENTLY ASKED QUESTIONS</h2>
            <div className="gold-line-short mx-auto"></div>
          </div>
          
          <div className="faq-container">
            {faqData.map((faq, index) => (
              <div 
                key={index} 
                className={`faq-item ${activeFaq === index ? 'active' : ''}`}
                onClick={() => toggleFaq(index)}
              >
                <div className="faq-question">
                  <h3>{faq.question}</h3>
                  <div className="faq-icon">
                    <svg viewBox="0 0 24 24" width="20" height="20" stroke="currentColor" strokeWidth="2" fill="none">
                      <path d={activeFaq === index ? "M5 12h14" : "M12 5v14M5 12h14"} />
                    </svg>
                  </div>
                </div>
                <motion.div 
                  className="faq-answer-wrapper"
                  initial={false}
                  animate={{ 
                    height: activeFaq === index ? 'auto' : 0,
                    opacity: activeFaq === index ? 1 : 0
                  }}
                  transition={{ duration: 0.3 }}
                >
                  <p className="faq-answer">{faq.answer}</p>
                </motion.div>
              </div>
            ))}
          </div>
        </div>
      </section>
      

    </div>
  );
};

export default Home;
