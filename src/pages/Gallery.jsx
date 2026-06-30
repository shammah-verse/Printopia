import React, { useState } from 'react';
import { motion } from 'framer-motion';
import ProductCard from '../components/ProductCard';

import { allProducts } from '../utils/mockData';


const ITEMS_PER_PAGE = 10;

const Gallery = () => {
  const [currentPage, setCurrentPage] = useState(1);
  
  const totalPages = Math.ceil(allProducts.length / ITEMS_PER_PAGE);
  const startIndex = (currentPage - 1) * ITEMS_PER_PAGE;
  const currentProducts = allProducts.slice(startIndex, startIndex + ITEMS_PER_PAGE);

  const handlePageChange = (page) => {
    setCurrentPage(page);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <motion.div 
      className="page-container"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.4 }}
    >
      <div className="container section">
        <h1 className="text-center">CURATED GALLERY</h1>
        <div className="gold-line-short mx-auto" style={{ marginBottom: '2rem' }}></div>
        <p className="text-center" style={{ marginBottom: '3rem', color: '#666' }}>
          Explore our extensive collection of authentic African art.
        </p>
        
        <div className="product-grid" style={{ marginBottom: '4rem' }}>
          {currentProducts.map(product => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
        
        {/* Pagination */}
        <div className="pagination" style={{ display: 'flex', justifyContent: 'center', gap: '0.5rem' }}>
          <button 
            className="btn-secondary" 
            style={{ padding: '0.5rem 1rem' }}
            disabled={currentPage === 1}
            onClick={() => handlePageChange(currentPage - 1)}
          >
            Prev
          </button>
          
          {[...Array(totalPages)].map((_, idx) => {
            const pageNumber = idx + 1;
            return (
              <button 
                key={pageNumber}
                className={currentPage === pageNumber ? 'btn-primary' : 'btn-secondary'}
                style={{ padding: '0.5rem 1rem', minWidth: '40px' }}
                onClick={() => handlePageChange(pageNumber)}
              >
                {pageNumber}
              </button>
            );
          })}
          
          <button 
            className="btn-secondary" 
            style={{ padding: '0.5rem 1rem' }}
            disabled={currentPage === totalPages}
            onClick={() => handlePageChange(currentPage + 1)}
          >
            Next
          </button>
        </div>
      </div>
    </motion.div>
  );
};

export default Gallery;
