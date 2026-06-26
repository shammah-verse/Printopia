import React from 'react';
import { Link } from 'react-router-dom';
import './ProductCard.css';

const ProductCard = ({ product }) => {
  return (
    <div className="product-card">
      <div className="product-image-container">
        {product.category && (
          <div className="product-badge">{product.category}</div>
        )}
        <img 
          src={product.images && product.images[0] ? product.images[0] : 'https://placehold.co/600x800/2d5f4f/FFF?text=Artwork'} 
          alt={product.title} 
          className="product-image" 
        />
        <div className="product-overlay">
          <button className="btn-add-cart">ADD TO CART</button>
        </div>
      </div>
      <div className="product-info">
        <div className="product-header">
          <h3 className="product-title"><Link to={`/product/${product.id}`}>{product.title}</Link></h3>
          <button className="btn-wishlist" aria-label="Save to wishlist">
            <svg viewBox="0 0 24 24" width="20" height="20" stroke="currentColor" strokeWidth="2" fill="none">
              <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"></path>
            </svg>
          </button>
        </div>
        <p className="product-artist">By {product.artist}</p>
        <div className="product-footer">
          <p className="product-price">{product.price} {product.currency}</p>
          <span className={`product-status ${product.inStock ? 'in-stock' : 'made-to-order'}`}>
            {product.inStock ? 'READY TO SHIP' : 'MADE TO ORDER'}
          </span>
        </div>
      </div>
    </div>
  );
};

export default ProductCard;
