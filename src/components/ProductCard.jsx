import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useShop } from '../context/ShopContext';
import './ProductCard.css';

const ProductCard = ({ product }) => {
  const { addToCart, toggleWishlist, wishlist } = useShop();
  const navigate = useNavigate();
  const [isHovered, setIsHovered] = useState(false);

  const isWishlisted = wishlist.some(item => item.id === product.id);

  const handleCardClick = (e) => {
    // Only navigate if we aren't clicking a button
    if (!e.target.closest('button')) {
      navigate(`/product/${product.id}`);
    }
  };

  return (
    <div 
      className="product-card-modern"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      onClick={handleCardClick}
    >
      <div className="card-image-wrapper">

        
        <img 
          src={product.images ? product.images[0] : `https://placehold.co/600x800/111524/e5b97d?text=Artwork`} 
          alt={product.title} 
          className="card-image"
        />

        {/* Hover Gradient Overlay */}
        <div className={`card-gradient-overlay ${isHovered ? 'active' : ''}`}></div>

        {/* Action Buttons (Gliding up) */}
        <div className={`card-actions ${isHovered ? 'active' : ''}`}>
          <button 
            className="card-btn btn-view-art"
            onClick={(e) => { e.stopPropagation(); navigate(`/product/${product.id}`); }}
          >
            VIEW ARTWORK
          </button>
          <button 
            className="card-btn btn-add-cart-icon"
            onClick={(e) => { e.stopPropagation(); addToCart(product); }}
            disabled={!product.inStock}
            title={product.inStock ? "Add to Cart" : "Out of Stock"}
          >
            <svg viewBox="0 0 24 24" width="20" height="20" stroke="currentColor" strokeWidth="2" fill="none">
              <path d="M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z"></path>
              <line x1="3" y1="6" x2="21" y2="6"></line>
              <path d="M16 10a4 4 0 0 1-8 0"></path>
            </svg>
          </button>
        </div>

        {/* Wishlist Icon - Always top right */}
        <button 
          className={`wishlist-toggle ${isWishlisted ? 'active' : ''}`}
          onClick={(e) => { e.stopPropagation(); toggleWishlist(product); }}
          aria-label="Toggle wishlist"
        >
          <svg viewBox="0 0 24 24" width="22" height="22" stroke="currentColor" strokeWidth="2" fill={isWishlisted ? "currentColor" : "none"}>
            <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"></path>
          </svg>
        </button>
      </div>

      <div className="card-details">
        <h3 className="card-title">{product.title}</h3>
        <p className="card-artist" style={{ fontSize: '0.85rem', color: 'var(--text-muted)', marginBottom: '0.5rem' }}>
          <button 
            onClick={(e) => { e.stopPropagation(); navigate(`/artist/${encodeURIComponent(product.artist.replace(/\s+/g, '-').toLowerCase())}`); }}
            style={{ background: 'none', border: 'none', color: 'inherit', padding: 0, cursor: 'pointer', textDecoration: 'underline' }}
          >
            {product.artist}
          </button>
        </p>
        
        <div className="card-footer">
          <p className="card-price">{product.price} {product.currency}</p>
          {!product.inStock && <span className="card-stock-badge">OUT OF STOCK</span>}
        </div>
      </div>
    </div>
  );
};

export default ProductCard;
