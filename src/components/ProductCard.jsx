import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useShop } from '../context/ShopContext';
import './ProductCard.css';

const ProductCard = ({ product }) => {
  const { addToCart, toggleWishlist, wishlist } = useShop();
  const navigate = useNavigate();
  const isWishlisted = wishlist.some(item => item.id === product.id);

  return (
    <div className="product-card">
      <div className="product-image-container">
        {product.category && (
          <div className="product-badge glass-panel">{product.category}</div>
        )}
        <img 
          src={product.images && product.images[0] ? product.images[0] : 'https://placehold.co/600x800/111524/e5b97d?text=Artwork'} 
          alt={product.title} 
          className="product-image" 
        />
        <div className="product-overlay glass-panel-dark">
          <button 
            className="btn-overlay btn-view" 
            onClick={() => navigate(`/product/${product.id}`)}
          >
            VIEW ARTWORK
          </button>
          <button 
            className="btn-overlay btn-add-cart" 
            onClick={() => addToCart(product)}
            disabled={!product.inStock}
          >
            {product.inStock ? 'ADD TO CART' : 'OUT OF STOCK'}
          </button>
        </div>
      </div>
      
      <div className="product-info">
        <div className="product-header">
          <div>
            <h3 className="product-title"><Link to={`/product/${product.id}`}>{product.title}</Link></h3>
            <p className="product-artist">{product.artist}</p>
          </div>
          <button 
            className={`btn-wishlist ${isWishlisted ? 'active' : ''}`} 
            aria-label="Save to wishlist"
            onClick={() => toggleWishlist(product)}
          >
            <svg viewBox="0 0 24 24" width="22" height="22" stroke="currentColor" strokeWidth="1.5" fill={isWishlisted ? "currentColor" : "none"}>
              <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"></path>
            </svg>
          </button>
        </div>
        
        <div className="product-footer">
          <p className="product-price">{product.price} {product.currency}</p>
          <span className={`product-status ${product.inStock ? 'in-stock' : 'made-to-order'}`}>
            {product.inStock ? 'AVAILABLE' : 'MADE TO ORDER'}
          </span>
        </div>
      </div>
    </div>
  );
};

export default ProductCard;
