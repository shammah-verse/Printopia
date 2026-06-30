import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const imagesMap = import.meta.glob('../../assets/*.{jpg,png,jpeg}', { eager: true, query: '?url', import: 'default' });
const allAssets = Object.values(imagesMap).filter(url => typeof url === 'string' && !url.includes('hero.png'));

// Mock data generator matching Gallery
const generateMockProducts = () => {
  const products = [];
  const artists = ["Amara Okafor", "Chidi Eze", "Nneka Diallo", "Kwame Mensah", "Zainab Ali"];
  const categories = ["Normal Print Art", "Own Photo Print", "Pencil & Painted Arts", "Framed African Culture Art"];
  const prices = [300, 500, 3500, 5000];
  
  for (let i = 1; i <= 8; i++) { // Using 8 for demo purposes in admin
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

const AdminProducts = () => {
  const [products, setProducts] = useState([]);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingProduct, setEditingProduct] = useState(null);
  
  // Form State
  const [formData, setFormData] = useState({
    title: '',
    artist: '',
    category: 'Original Painting',
    price: '',
    inStock: true
  });

  useEffect(() => {
    setProducts(generateMockProducts());
  }, []);

  const openModal = (product = null) => {
    if (product) {
      setEditingProduct(product);
      setFormData({
        title: product.title,
        artist: product.artist,
        category: product.category,
        price: product.price,
        inStock: product.inStock
      });
    } else {
      setEditingProduct(null);
      setFormData({
        title: '',
        artist: '',
        category: 'Original Painting',
        price: '',
        inStock: true
      });
    }
    setIsModalOpen(true);
  };

  const closeModal = () => {
    setIsModalOpen(false);
    setEditingProduct(null);
  };

  const handleInputChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
    }));
  };

  const handleSave = (e) => {
    e.preventDefault();
    if (editingProduct) {
      // Update existing
      setProducts(prev => prev.map(p => 
        p.id === editingProduct.id 
          ? { ...p, ...formData, price: Number(formData.price) } 
          : p
      ));
    } else {
      // Create new
      const newProduct = {
        ...formData,
        id: `art-${Math.floor(Math.random() * 10000)}`,
        currency: 'KES',
        price: Number(formData.price),
        images: ['https://placehold.co/600x800/1a1f3a/FFF?text=New+Artwork']
      };
      setProducts(prev => [newProduct, ...prev]);
    }
    closeModal();
  };

  const handleDelete = (id) => {
    if (window.confirm("Are you sure you want to delete this product?")) {
      setProducts(prev => prev.filter(p => p.id !== id));
    }
  };

  return (
    <div>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem' }}>
        <h2>Product Catalog</h2>
        <button className="btn-primary" onClick={() => openModal()}>
          + Add New Product
        </button>
      </div>

      <div className="admin-table-container glass-panel">
        <table className="admin-table">
          <thead>
            <tr>
              <th>ID</th>
              <th>Image</th>
              <th>Title</th>
              <th>Artist</th>
              <th>Price</th>
              <th>Status</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {products.map(product => (
              <tr key={product.id}>
                <td style={{ fontWeight: 600, color: 'var(--text-muted)' }}>{product.id}</td>
                <td>
                  <img src={product.images[0]} alt={product.title} style={{ width: '40px', height: '40px', objectFit: 'cover', borderRadius: '4px' }} />
                </td>
                <td style={{ fontWeight: 500 }}>{product.title}</td>
                <td>{product.artist}</td>
                <td>{product.price} KES</td>
                <td>
                  <span className={`status-badge ${product.inStock ? 'status-instock' : 'status-outofstock'}`}>
                    {product.inStock ? 'In Stock' : 'Out of Stock'}
                  </span>
                </td>
                <td>
                  <div className="action-buttons">
                    <button className="btn-icon" onClick={() => openModal(product)} title="Edit">
                      <svg viewBox="0 0 24 24" width="16" height="16" stroke="currentColor" strokeWidth="2" fill="none"><path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"></path><path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"></path></svg>
                    </button>
                    <button className="btn-icon" onClick={() => handleDelete(product.id)} title="Delete" style={{ color: '#d32f2f' }}>
                      <svg viewBox="0 0 24 24" width="16" height="16" stroke="currentColor" strokeWidth="2" fill="none"><polyline points="3 6 5 6 21 6"></polyline><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path></svg>
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Add/Edit Modal */}
      <AnimatePresence>
        {isModalOpen && (
          <motion.div 
            className="admin-modal-overlay"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <motion.div 
              className="admin-modal"
              initial={{ scale: 0.9, opacity: 0, y: 20 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.9, opacity: 0, y: 20 }}
            >
              <div className="modal-header">
                <h2>{editingProduct ? 'Edit Product' : 'Add New Product'}</h2>
                <button className="btn-close" onClick={closeModal}>
                  <svg viewBox="0 0 24 24" width="24" height="24" stroke="currentColor" strokeWidth="2" fill="none"><line x1="18" y1="6" x2="6" y2="18"></line><line x1="6" y1="6" x2="18" y2="18"></line></svg>
                </button>
              </div>

              <form onSubmit={handleSave} className="premium-form">
                <div className="form-group" style={{ marginBottom: '1.5rem' }}>
                  <input type="text" name="title" value={formData.title} onChange={handleInputChange} placeholder=" " required />
                  <label className={formData.title ? 'active-label' : ''}>Artwork Title</label>
                </div>
                
                <div className="form-group" style={{ marginBottom: '1.5rem' }}>
                  <input type="text" name="artist" value={formData.artist} onChange={handleInputChange} placeholder=" " required />
                  <label className={formData.artist ? 'active-label' : ''}>Artist Name</label>
                </div>

                <div className="form-row">
                  <div className="form-group" style={{ marginBottom: '1.5rem' }}>
                    <select name="category" value={formData.category} onChange={handleInputChange} className="w-100" style={{ background: 'transparent', border: 'none', borderBottom: '1px solid var(--border-color)', padding: '1rem 0 0.5rem', color: 'var(--text-dark)', outline: 'none' }}>
                      <option value="Normal Print Art" style={{color: '#000'}}>Normal Print Art</option>
                      <option value="Own Photo Print" style={{color: '#000'}}>Own Photo Print</option>
                      <option value="Pencil & Painted Arts" style={{color: '#000'}}>Pencil & Painted Arts</option>
                      <option value="Framed African Culture Art" style={{color: '#000'}}>Framed African Culture Art</option>
                    </select>
                    <label className="active-label" style={{ top: '-0.5rem', fontSize: '0.75rem' }}>Category</label>
                  </div>
                  <div className="form-group" style={{ marginBottom: '1.5rem' }}>
                    <input type="number" name="price" value={formData.price} onChange={handleInputChange} placeholder=" " required min="0" />
                    <label className={formData.price ? 'active-label' : ''}>Price (KES)</label>
                  </div>
                </div>

                <div style={{ marginBottom: '2.5rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                  <input type="checkbox" id="inStock" name="inStock" checked={formData.inStock} onChange={handleInputChange} style={{ width: 'auto', accentColor: 'var(--accent-gold)' }} />
                  <label htmlFor="inStock" style={{ position: 'static', pointerEvents: 'auto', color: 'var(--text-dark)' }}>Product is in stock</label>
                </div>

                <div style={{ display: 'flex', gap: '1rem', justifyContent: 'flex-end' }}>
                  <button type="button" className="btn-secondary" onClick={closeModal}>Cancel</button>
                  <button type="submit" className="btn-primary">Save Product</button>
                </div>
              </form>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default AdminProducts;
