import React, { useEffect } from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';

const Returns = () => {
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
            <h1 style={{ fontSize: '4rem', marginBottom: '1.5rem' }}>RETURNS & REFUNDS</h1>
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
              <h2 style={{ color: 'var(--text-dark)', marginBottom: '1rem' }}>Our Authenticity Guarantee</h2>
              <p style={{ color: 'var(--text-muted)', fontSize: '1.1rem', lineHeight: '1.8' }}>
                Every artwork from Printopia is accompanied by a digitally-verifiable Certificate of Authenticity signed by the artist. We stand behind the quality and provenance of every piece in our collection.
              </p>
            </div>

            <div>
              <h2 style={{ color: 'var(--text-dark)', marginBottom: '1rem' }}>Returns Policy</h2>
              <p style={{ color: 'var(--text-muted)', fontSize: '1.1rem', lineHeight: '1.8' }}>
                If an artwork does not perfectly suit your space, you may initiate a return within <strong>14 days of delivery</strong>. The piece must be returned in its original condition and packaging. Due to the sensitive nature of original artworks, return crating and shipping costs are the responsibility of the collector.
              </p>
            </div>

            <div>
              <h2 style={{ color: 'var(--text-dark)', marginBottom: '1rem' }}>Refunds Process</h2>
              <p style={{ color: 'var(--text-muted)', fontSize: '1.1rem', lineHeight: '1.8' }}>
                Upon receiving and inspecting the returned artwork, we will issue a full refund to your original payment method within 5-7 business days. Custom commissions are deeply personal and are non-refundable once the final sketches have been approved.
              </p>
            </div>
            
            <div className="text-center" style={{ marginTop: '2rem' }}>
              <Link to="/contact" className="btn-primary">INITIATE A RETURN</Link>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
};

export default Returns;
