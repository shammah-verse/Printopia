import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { useShop } from '../context/ShopContext';
import './ProductDetails.css';

// Mock data fetcher
const getProductById = (id) => {
  // In a real app, this would fetch from an API or central state.
  // We'll mock a generic product response if it matches the pattern or return null.
  return {
    id: id,
    title: id.includes('sim') ? 'Echoes of the Ancestors' : 'Artwork Title',
    artist: 'Amara Okafor',
    category: 'Original Painting',
    price: 340,
    currency: 'USD',
    inStock: true,
    description: 'This stunning piece captures the vibrant essence of cultural heritage through bold brushstrokes and a masterful command of color. The intertwining geometric patterns represent the unbroken lineage of generations past, while the rich, earthy palette evokes the warmth of the motherland. Hand-painted on premium canvas, this artwork serves as both a focal point and a conversation starter for any sophisticated space.',
    dimensions: '60cm x 80cm (24" x 31")',
    medium: 'Acrylic and Gold Leaf on Canvas',
    images: [
      `https://placehold.co/800x1000/111524/e5b97d?text=Artwork+View+1`,
      `https://placehold.co/800x1000/234b3e/faf9f6?text=Artwork+View+2`
    ]
  };
};

const ProductDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { addToCart, toggleWishlist, wishlist } = useShop();
  
  const [product, setProduct] = useState(null);
  const [activeImage, setActiveImage] = useState(0);

  useEffect(() => {
    // Scroll to top on mount
    window.scrollTo(0, 0);
    const fetchedProduct = getProductById(id);
    setProduct(fetchedProduct);
  }, [id]);

  if (!product) {
    return (
      <div className="page-container container section text-center">
        <h2>Artwork not found.</h2>
        <button className="btn-primary" onClick={() => navigate('/gallery')} style={{ marginTop: '2rem' }}>
          RETURN TO GALLERY
        </button>
      </div>
    );
  }

  const isWishlisted = wishlist.some(item => item.id === product.id);

  return (
    <motion.div 
      className="page-container product-details-page"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.5 }}
    >
      <div className="container details-container">
        {/* Left Column: Image Viewer */}
        <div className="details-images">
          <div className="main-image-wrapper">
            <img 
              src={product.images[activeImage]} 
              alt={`${product.title} - View ${activeImage + 1}`} 
              className="main-image"
            />
          </div>
          {product.images.length > 1 && (
            <div className="thumbnail-list">
              {product.images.map((img, idx) => (
                <button 
                  key={idx} 
                  className={`thumbnail-btn ${activeImage === idx ? 'active' : ''}`}
                  onClick={() => setActiveImage(idx)}
                >
                  <img src={img} alt={`Thumbnail ${idx + 1}`} />
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Right Column: Info & Actions */}
        <div className="details-info">
          <p className="details-category uppercase-spaced">{product.category}</p>
          <h1 className="details-title">{product.title}</h1>
          <p className="details-artist tagline">by {product.artist}</p>
          
          <div className="details-price-row">
            <p className="details-price">{product.price} {product.currency}</p>
            <span className={`details-status ${product.inStock ? 'text-teal' : 'text-muted'}`}>
              {product.inStock ? 'AVAILABLE' : 'MADE TO ORDER'}
            </span>
          </div>
          
          <div className="gold-line" style={{ margin: '2rem 0' }}></div>
          
          <div className="details-description">
            <p>{product.description}</p>
          </div>
          
          <div className="details-specs">
            <div className="spec-row">
              <span className="spec-label">Medium</span>
              <span className="spec-value">{product.medium}</span>
            </div>
            <div className="spec-row">
              <span className="spec-label">Dimensions</span>
              <span className="spec-value">{product.dimensions}</span>
            </div>
            <div className="spec-row">
              <span className="spec-label">Authenticity</span>
              <span className="spec-value">Signed by artist, includes Certificate of Authenticity</span>
            </div>
          </div>

          <div className="details-actions">
            <button 
              className="btn-primary add-to-cart-large" 
              onClick={() => addToCart(product)}
              disabled={!product.inStock}
            >
              {product.inStock ? 'ADD TO CART' : 'OUT OF STOCK'}
            </button>
            <button 
              className={`btn-secondary wishlist-large ${isWishlisted ? 'active' : ''}`}
              onClick={() => toggleWishlist(product)}
            >
              <svg viewBox="0 0 24 24" width="20" height="20" stroke="currentColor" strokeWidth="1.5" fill={isWishlisted ? "currentColor" : "none"}>
                <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"></path>
              </svg>
              {isWishlisted ? 'SAVED' : 'SAVE TO WISHLIST'}
            </button>
          </div>
          
          <div className="shipping-notice">
            <svg viewBox="0 0 24 24" width="16" height="16" stroke="currentColor" strokeWidth="2" fill="none"><rect x="1" y="3" width="15" height="13"></rect><polygon points="16 8 20 8 23 11 23 16 16 16 16 8"></polygon><circle cx="5.5" cy="18.5" r="2.5"></circle><circle cx="18.5" cy="18.5" r="2.5"></circle></svg>
            <span>Complimentary global shipping on orders over $500. Securely crated and insured.</span>
          </div>
        </div>
      </div>
    </motion.div>
  );
};

export default ProductDetails;
