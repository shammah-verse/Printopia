import React, { useEffect, useState } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import ProductCard from '../components/ProductCard';
import { allProducts } from '../utils/mockData';
import './About.css'; // Reuse some about styles

const ArtistPortfolio = () => {
  const { name } = useParams();
  const navigate = useNavigate();
  const [artistProducts, setArtistProducts] = useState([]);
  
  // Clean up the URL name parameter to match actual artist names
  const decodedName = decodeURIComponent(name).replace(/-/g, ' ');

  useEffect(() => {
    window.scrollTo(0, 0);
    // Find all products by this artist (case-insensitive match)
    const products = allProducts.filter(p => p.artist.toLowerCase() === decodedName.toLowerCase());
    setArtistProducts(products);
  }, [decodedName]);

  if (artistProducts.length === 0) {
    return (
      <div className="page-container container section text-center">
        <h2>Artist Not Found</h2>
        <p>We couldn't find a portfolio for {decodedName}.</p>
        <button className="btn-primary" onClick={() => navigate('/gallery')} style={{ marginTop: '2rem' }}>
          RETURN TO GALLERY
        </button>
      </div>
    );
  }

  const artist = artistProducts[0].artist; // Actual formatted name

  return (
    <div className="page-container">
      {/* Portfolio Hero */}
      <section className="about-hero" style={{ height: '50vh', minHeight: '400px' }}>
        <div className="about-hero-bg">
          <img src="https://placehold.co/1920x800/1a1f3a/d4a574?text=Artist+Studio" alt="Artist Studio" />
          <div className="about-hero-overlay"></div>
        </div>
        <motion.div 
          className="container about-hero-content"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <h4 className="uppercase-spaced text-gold">Featured Creator</h4>
          <h1>{artist}</h1>
          <p className="tagline" style={{ maxWidth: '600px', margin: '0 auto' }}>
            Discover the creative journey and unique portfolio of {artist}.
          </p>
          <Link to={`/commissions?artist=${encodeURIComponent(artist)}`} className="btn-primary" style={{ marginTop: '2rem' }}>
            REQUEST CUSTOM COMMISSION
          </Link>
        </motion.div>
      </section>

      {/* Artist Portfolio */}
      <section className="section container">
        <div className="section-header text-center">
          <h2>PORTFOLIO</h2>
          <div className="gold-line-short mx-auto"></div>
          <p className="tagline mx-auto" style={{ maxWidth: '600px', marginTop: '1rem' }}>
            Explore the available original works and prints by {artist}.
          </p>
        </div>

        <div className="product-grid" style={{ marginBottom: '4rem' }}>
          {artistProducts.map(product => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </section>
    </div>
  );
};

export default ArtistPortfolio;
