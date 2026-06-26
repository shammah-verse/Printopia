import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { useShop } from '../context/ShopContext';
import './Commissions.css';

const Commissions = () => {
  const { toast } = useShop();
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    medium: 'Painting',
    size: 'Medium (60x80cm)',
    budget: '',
    description: ''
  });
  
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // Mock API submission
    setSubmitted(true);
    // Ideally toast would be imported or triggered here, but for now we'll rely on the local state success message
  };

  return (
    <motion.div 
      className="page-container"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.4 }}
    >
      <div className="commissions-hero bg-dark">
        <div className="container">
          <h1 className="text-center text-light">CREATE YOUR MASTERPIECE</h1>
          <div className="gold-line-short mx-auto"></div>
          <p className="text-center text-light tagline" style={{ maxWidth: '600px', margin: '0 auto 2rem' }}>
            Work directly with our talented artists to create a personalized piece reflecting your vision and style.
          </p>
        </div>
      </div>

      <div className="container section commissions-content">
        <div className="process-info">
          <h2>THE PROCESS</h2>
          <div className="gold-line-short"></div>
          
          <div className="process-step">
            <div className="step-number">01</div>
            <div>
              <h3>Consultation</h3>
              <p>We review your brief and match you with the perfect artist for your vision.</p>
            </div>
          </div>
          
          <div className="process-step">
            <div className="step-number">02</div>
            <div>
              <h3>Design & Quote</h3>
              <p>The artist provides initial sketches and we finalize the timeline and pricing.</p>
            </div>
          </div>
          
          <div className="process-step">
            <div className="step-number">03</div>
            <div>
              <h3>Creation</h3>
              <p>Your piece is brought to life. We provide updates at key milestones.</p>
            </div>
          </div>
          
          <div className="process-step">
            <div className="step-number">04</div>
            <div>
              <h3>Delivery</h3>
              <p>The finished masterpiece is securely packaged and shipped globally.</p>
            </div>
          </div>
        </div>

        <div className="form-container">
          {submitted ? (
            <div className="success-state">
              <svg viewBox="0 0 24 24" width="64" height="64" stroke="var(--secondary-teal)" strokeWidth="2" fill="none">
                <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"></path>
                <polyline points="22 4 12 14.01 9 11.01"></polyline>
              </svg>
              <h3>Request Received</h3>
              <p>Thank you for your interest! Our curation team will review your brief and contact you within 48 hours to discuss the next steps.</p>
            </div>
          ) : (
            <form className="commission-form" onSubmit={handleSubmit}>
              <h3>Start Your Commission</h3>
              
              <div className="form-group">
                <label htmlFor="name">Full Name *</label>
                <input type="text" id="name" name="name" required value={formData.name} onChange={handleChange} />
              </div>
              
              <div className="form-row">
                <div className="form-group">
                  <label htmlFor="email">Email Address *</label>
                  <input type="email" id="email" name="email" required value={formData.email} onChange={handleChange} />
                </div>
                <div className="form-group">
                  <label htmlFor="phone">Phone Number</label>
                  <input type="tel" id="phone" name="phone" value={formData.phone} onChange={handleChange} />
                </div>
              </div>

              <div className="form-row">
                <div className="form-group">
                  <label htmlFor="medium">Preferred Medium</label>
                  <select id="medium" name="medium" value={formData.medium} onChange={handleChange}>
                    <option value="Painting">Painting (Acrylic/Oil)</option>
                    <option value="Sculpture">Sculpture</option>
                    <option value="Digital">Digital Art</option>
                    <option value="Mixed">Mixed Media</option>
                  </select>
                </div>
                <div className="form-group">
                  <label htmlFor="size">Estimated Size</label>
                  <select id="size" name="size" value={formData.size} onChange={handleChange}>
                    <option value="Small">Small (up to 40x40cm)</option>
                    <option value="Medium">Medium (up to 80x80cm)</option>
                    <option value="Large">Large (up to 120x120cm)</option>
                    <option value="Oversized">Oversized / Mural</option>
                  </select>
                </div>
              </div>

              <div className="form-group">
                <label htmlFor="budget">Budget Range (USD) *</label>
                <select id="budget" name="budget" required value={formData.budget} onChange={handleChange}>
                  <option value="">Select a range</option>
                  <option value="500-1000">$500 - $1,000</option>
                  <option value="1000-2500">$1,000 - $2,500</option>
                  <option value="2500-5000">$2,500 - $5,000</option>
                  <option value="5000+">$5,000+</option>
                </select>
              </div>

              <div className="form-group">
                <label htmlFor="description">Design Brief / Vision *</label>
                <textarea 
                  id="description" 
                  name="description" 
                  rows="5" 
                  required 
                  placeholder="Tell us about your idea, colors, style, and any specific cultural elements..."
                  value={formData.description}
                  onChange={handleChange}
                ></textarea>
              </div>

              <button type="submit" className="btn-primary" style={{ width: '100%', marginTop: '1rem' }}>
                SUBMIT REQUEST
              </button>
            </form>
          )}
        </div>
      </div>
    </motion.div>
  );
};

export default Commissions;
