import React, { useState } from 'react';
import { motion } from 'framer-motion';
import ProductCard from '../components/ProductCard';

const imagesMap = import.meta.glob('../assets/*.{jpg,png,jpeg}', { eager: true, query: '?url', import: 'default' });
const allAssets = Object.values(imagesMap).filter(url => typeof url === 'string' && !url.includes('hero.png'));

// Generate mock data for pagination
const generateMockProducts = () => {
  const products = [];
  const artists = ["Amara Okafor", "Chidi Eze", "Nneka Diallo", "Kwame Mensah", "Zainab Ali"];
  const categories = ["Normal Print Art", "Own Photo Print", "Pencil & Painted Arts", "Framed African Culture Art"];
  const prices = [300, 500, 3500, 5000];
  
  for (let i = 1; i <= 24; i++) {
    const catIndex = i % categories.length;
    products.push({
      id: `art-00${i}`,
      title: `Artwork Title ${i}`,
      artist: artists[i % artists.length],
      category: categories[catIndex],
      price: prices[catIndex],
      currency: "KES",
      inStock: i % 5 !== 0,
      images: [allAssets[(i - 1) % allAssets.length] || `https://placehold.co/600x800/${i % 2 === 0 ? '1a1f3a' : '2d5f4f'}/FFF?text=Artwork+${i}`]
    });
  }
  return products;
};

const allProducts = generateMockProducts();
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
