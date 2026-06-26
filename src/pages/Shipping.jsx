import React, { useEffect } from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';

const Shipping = () => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="policy-page">
      <section className="section bg-dark text-center" style={{ paddingTop: '10rem', paddingBottom: '6rem' }}>
        <div className="container">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <h4 className="uppercase-spaced text-gold">Printopia Policies</h4>
            <h1 style={{ fontSize: '4rem', marginBottom: '1.5rem' }}>SHIPPING & HANDLING</h1>
            <div className="gold-line-short mx-auto"></div>
          </motion.div>
        </div>
      </section>

      <section className="section" style={{ backgroundColor: 'var(--bg-cream)' }}>
        <div className="container" style={{ maxWidth: '800px', margin: '0 auto' }}>
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            style={{ display: 'flex', flexDirection: 'column', gap: '3rem' }}
          >
            <div>
              <h2 style={{ color: 'var(--text-dark)', marginBottom: '1rem' }}>Global Complimentary Shipping</h2>
              <p style={{ color: 'var(--text-muted)', fontSize: '1.1rem', lineHeight: '1.8' }}>
                We believe that acquiring a masterpiece should be a seamless experience. Printopia offers complimentary, fully-insured global shipping on all original paintings and limited edition prints.
              </p>
            </div>

            <div>
              <h2 style={{ color: 'var(--text-dark)', marginBottom: '1rem' }}>Professional Crating</h2>
              <p style={{ color: 'var(--text-muted)', fontSize: '1.1rem', lineHeight: '1.8' }}>
                Every original artwork is carefully packaged in custom-built, museum-grade wooden crates to ensure its complete protection during transit. Prints are shipped flat in reinforced archival folios.
              </p>
            </div>

            <div>
              <h2 style={{ color: 'var(--text-dark)', marginBottom: '1rem' }}>Delivery Timelines</h2>
              <p style={{ color: 'var(--text-muted)', fontSize: '1.1rem', lineHeight: '1.8' }}>
                <strong>Local (Nairobi CBD):</strong> Free same-day delivery via our white-glove courier service. <br/>
                <strong>Africa:</strong> 3-5 business days. <br/>
                <strong>International:</strong> 7-14 business days, depending on customs processing in the destination country.
              </p>
            </div>
            
            <div className="text-center" style={{ marginTop: '2rem' }}>
              <Link to="/contact" className="btn-primary">HAVE QUESTIONS?</Link>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
};

export default Shipping;
