import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import './Contact.css';

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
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
  };

  return (
    <div className="contact-page">
      {/* Hero Section */}
      <section className="contact-hero">
        <div className="contact-hero-bg">
          <img src="https://placehold.co/1920x600/111524/faf9f6?text=Get+In+Touch" alt="Contact Us" />
          <div className="contact-hero-overlay"></div>
        </div>
        <motion.div 
          className="container contact-hero-content"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <h4 className="uppercase-spaced text-gold">We Are Here For You</h4>
          <h1>CONTACT US</h1>
        </motion.div>
      </section>

      <section className="section bg-light">
        <div className="container">
          <div className="contact-layout">
            
            {/* Left: Info */}
            <motion.div 
              className="contact-info-block"
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <h2>VISIT THE GALLERY</h2>
              <div className="gold-line-short"></div>
              <p className="contact-desc">
                Whether you have a question about an artwork, need shipping details, or want to arrange a private viewing, our team is ready to assist you.
              </p>
              
              <div className="info-item">
                <div className="info-icon">
                  <svg viewBox="0 0 24 24" width="24" height="24" stroke="var(--accent-gold)" strokeWidth="2" fill="none">
                    <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"></path>
                    <circle cx="12" cy="10" r="3"></circle>
                  </svg>
                </div>
                <div className="info-content">
                  <h4>Location</h4>
                  <p>Kenya National Archives<br/>Nairobi CBD, Kenya<br/><span className="text-gold" style={{fontSize: '0.9em'}}>* Free Deliveries Here</span></p>
                </div>
              </div>
              
              <div className="info-item">
                <div className="info-icon">
                  <svg viewBox="0 0 24 24" width="24" height="24" stroke="var(--accent-gold)" strokeWidth="2" fill="none">
                    <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"></path>
                  </svg>
                </div>
                <div className="info-content">
                  <h4>Phone</h4>
                  <p>+234 (0) 800 123 4567<br/>Mon-Fri, 9am - 6pm WAT</p>
                </div>
              </div>
              
              <div className="info-item">
                <div className="info-icon">
                  <svg viewBox="0 0 24 24" width="24" height="24" stroke="var(--accent-gold)" strokeWidth="2" fill="none">
                    <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"></path>
                    <polyline points="22,6 12,13 2,6"></polyline>
                  </svg>
                </div>
                <div className="info-content">
                  <h4>Email</h4>
                  <p>inquiries@printopia.com<br/>curator@printopia.com</p>
                </div>
              </div>
            </motion.div>

            {/* Right: Form */}
            <motion.div 
              className="contact-form-block"
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <div className="premium-form-card">
                <h3>SEND A MESSAGE</h3>
                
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
                    <h4>Message Sent</h4>
                    <p>We have received your message and will get back to you shortly.</p>
                  </motion.div>
                ) : (
                  <form onSubmit={handleSubmit} className="premium-form">
                    <div className="form-group">
                      <input type="text" name="name" value={formData.name} onChange={handleChange} required placeholder=" " />
                      <label>Your Name</label>
                    </div>
                    
                    <div className="form-group">
                      <input type="email" name="email" value={formData.email} onChange={handleChange} required placeholder=" " />
                      <label>Email Address</label>
                    </div>
                    
                    <div className="form-group">
                      <select name="subject" value={formData.subject} onChange={handleChange} required>
                        <option value="" disabled>Select a Subject</option>
                        <option value="Artwork Inquiry">Artwork Inquiry</option>
                        <option value="Shipping Status">Shipping Status</option>
                        <option value="Private Viewing">Private Viewing</option>
                        <option value="Other">Other</option>
                      </select>
                      <label className="active-label">Subject</label>
                    </div>
                    
                    <div className="form-group">
                      <textarea name="message" value={formData.message} onChange={handleChange} rows="5" required placeholder=" "></textarea>
                      <label>Your Message</label>
                    </div>
                    
                    <button type="submit" className="btn-primary w-100 mt-2">SEND MESSAGE</button>
                  </form>
                )}
              </div>
            </motion.div>
            
          </div>
        </div>
      </section>
      
      {/* Visual Map */}
      <section className="map-placeholder">
        <iframe 
          src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1m3!1d15955.27744436814!2d36.81471196162383!3d-1.2828476686370425!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x182f10d65bf3f8e5%3A0xc3f1dc214150df2c!2sKenya%20National%20Archives!5e0!3m2!1sen!2ske!4v1700000000000!5m2!1sen!2ske" 
          width="100%" 
          height="100%" 
          style={{ border: 0 }} 
          allowFullScreen="" 
          loading="lazy" 
          referrerPolicy="no-referrer-when-downgrade"
          title="Kenya National Archives Location"
        ></iframe>
      </section>
    </div>
  );
};

export default Contact;
