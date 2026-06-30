import React, { useState, useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { motion } from 'framer-motion';
import './Commissions.css';

const Commissions = () => {
  const location = useLocation();
  const queryParams = new URLSearchParams(location.search);
  const artistParam = queryParams.get('artist');

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    medium: 'Acrylic',
    budget: '',
    description: ''
  });

  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
    // Real implementation would send this to the backend
  };

  return (
    <div className="commissions-page">
      {/* Hero Section */}
      <section className="commissions-hero">
        <div className="commissions-hero-bg">
          <img src="https://placehold.co/1920x800/111524/e5b97d?text=Printopia" alt="Printopia" />
          <div className="commissions-hero-overlay"></div>
        </div>
        <motion.div 
          className="container commissions-hero-content"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <h4 className="uppercase-spaced text-gold">Bespoke Creations</h4>
          <h1>{artistParam ? `COMMISSION ${artistParam.toUpperCase()}` : 'CUSTOM ART'}</h1>
          <p className="tagline">Commission a personalized masterpiece that reflects your unique vision and style.</p>
        </motion.div>
      </section>

      <section className="section bg-light">
        <div className="container">
          <div className="commissions-layout">
            
            {/* Left Column: Process */}
            <div className="commissions-info">
              <h2>THE PROCESS</h2>
              <div className="gold-line-short"></div>
              <p style={{ marginBottom: '3rem', color: 'var(--text-muted)', fontSize: '1.1rem' }}>
                Collaborate directly with our master artists to bring your concept to life. 
                Our commission process is highly personalized, ensuring the final piece perfectly resonates with your space.
              </p>
              
              <div className="process-timeline">
                <motion.div className="process-step" initial={{ opacity: 0, x: -20 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}>
                  <div className="step-number">01</div>
                  <div className="step-content">
                    <h3>Consultation</h3>
                    <p>We discuss your vision, preferred medium, color palette, and dimensions.</p>
                  </div>
                </motion.div>
                
                <motion.div className="process-step" initial={{ opacity: 0, x: -20 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ delay: 0.1 }}>
                  <div className="step-number">02</div>
                  <div className="step-content">
                    <h3>Concept & Quote</h3>
                    <p>The artist provides a preliminary sketch and a detailed quote for your approval.</p>
                  </div>
                </motion.div>
                
                <motion.div className="process-step" initial={{ opacity: 0, x: -20 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ delay: 0.2 }}>
                  <div className="step-number">03</div>
                  <div className="step-content">
                    <h3>Creation</h3>
                    <p>The artist begins painting. We provide progress updates to ensure alignment with your vision.</p>
                  </div>
                </motion.div>
                
                <motion.div className="process-step" initial={{ opacity: 0, x: -20 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ delay: 0.3 }}>
                  <div className="step-number">04</div>
                  <div className="step-content">
                    <h3>Delivery</h3>
                    <p>Your finished masterpiece is securely crated, fully insured, and shipped to your door.</p>
                  </div>
                </motion.div>
              </div>
            </div>

            {/* Right Column: Form */}
            <div className="commissions-form-wrapper">
              <div className="premium-form-card">
                <h3>{artistParam ? `REQUEST FROM ${artistParam.toUpperCase()}` : 'REQUEST A COMMISSION'}</h3>
                
                {submitted ? (
                  <motion.div 
                    className="form-success"
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                  >
                    <svg viewBox="0 0 24 24" width="48" height="48" stroke="var(--accent-gold)" strokeWidth="1.5" fill="none">
                      <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"></path>
                      <polyline points="22 4 12 14.01 9 11.01"></polyline>
                    </svg>
                    <h4>Request Received</h4>
                    <p>Thank you for your interest. A curator will contact you within 24 hours to schedule your consultation.</p>
                    <button className="btn-secondary" onClick={() => setSubmitted(false)}>SUBMIT ANOTHER</button>
                  </motion.div>
                ) : (
                  <form onSubmit={handleSubmit} className="premium-form">
                    <div className="form-group">
                      <input type="text" name="name" value={formData.name} onChange={handleChange} required placeholder=" " />
                      <label>Full Name</label>
                    </div>
                    
                    <div className="form-row">
                      <div className="form-group">
                        <input type="email" name="email" value={formData.email} onChange={handleChange} required placeholder=" " />
                        <label>Email Address</label>
                      </div>
                      <div className="form-group">
                        <input type="tel" name="phone" value={formData.phone} onChange={handleChange} placeholder=" " />
                        <label>Phone (Optional)</label>
                      </div>
                    </div>
                    
                    <div className="form-row">
                      <div className="form-group">
                        <select name="medium" value={formData.medium} onChange={handleChange} required>
                          <option value="Acrylic">Acrylic on Canvas</option>
                          <option value="Oil">Oil on Canvas</option>
                          <option value="Mixed Media">Mixed Media</option>
                          <option value="Charcoal">Charcoal / Pencil</option>
                          <option value="Board Print">Board Print</option>
                          <option value="Digital">Digital Art</option>
                        </select>
                        <label className="active-label">Preferred Medium</label>
                      </div>
                      <div className="form-group">
                        <select name="budget" value={formData.budget} onChange={handleChange} required>
                          <option value="" disabled>Select Budget Range</option>
                          <option value="$500 - $1,000">$500 - $1,000</option>
                          <option value="$1,000 - $2,500">$1,000 - $2,500</option>
                          <option value="$2,500 - $5,000">$2,500 - $5,000</option>
                          <option value="$5,000+">$5,000+</option>
                        </select>
                        <label className="active-label">Budget Range</label>
                      </div>
                    </div>
                    
                    <div className="form-group">
                      <textarea name="description" value={formData.description} onChange={handleChange} rows="4" required placeholder=" "></textarea>
                      <label>Tell us about your vision...</label>
                    </div>
                    
                    <button type="submit" className="btn-primary w-100 mt-2">SUBMIT INQUIRY</button>
                  </form>
                )}
              </div>
            </div>
            
          </div>
        </div>
      </section>
    </div>
  );
};

export default Commissions;
