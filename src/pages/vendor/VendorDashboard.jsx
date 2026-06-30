import React from 'react';
import { motion } from 'framer-motion';

const VendorDashboard = () => {
  return (
    <motion.div 
      className="dashboard-overview"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
    >
      <div className="stat-cards" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: '1.5rem', marginBottom: '2.5rem' }}>
        <div className="stat-card glass-panel" style={{ padding: '1.5rem' }}>
          <h4 style={{ color: 'var(--text-muted)', fontSize: '0.9rem', marginBottom: '0.5rem' }}>Total Earnings</h4>
          <h2 style={{ color: 'var(--accent-gold)' }}>12,450 KES</h2>
        </div>
        <div className="stat-card glass-panel" style={{ padding: '1.5rem' }}>
          <h4 style={{ color: 'var(--text-muted)', fontSize: '0.9rem', marginBottom: '0.5rem' }}>Artworks Sold</h4>
          <h2>8</h2>
        </div>
        <div className="stat-card glass-panel" style={{ padding: '1.5rem' }}>
          <h4 style={{ color: 'var(--text-muted)', fontSize: '0.9rem', marginBottom: '0.5rem' }}>Pending Commissions</h4>
          <h2>3</h2>
        </div>
        <div className="stat-card glass-panel" style={{ padding: '1.5rem' }}>
          <h4 style={{ color: 'var(--text-muted)', fontSize: '0.9rem', marginBottom: '0.5rem' }}>Profile Views</h4>
          <h2>1,204</h2>
        </div>
      </div>

      <div className="dashboard-grid" style={{ display: 'grid', gridTemplateColumns: '1fr', gap: '2rem' }}>
        <div className="recent-orders glass-panel" style={{ padding: '2rem' }}>
          <div className="card-header" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' }}>
            <h3>Recent Commissions</h3>
            <button className="btn-secondary" style={{ padding: '0.5rem 1rem', fontSize: '0.8rem' }}>VIEW ALL</button>
          </div>
          
          <table className="admin-table w-100" style={{ textAlign: 'left', borderCollapse: 'collapse' }}>
            <thead>
              <tr style={{ borderBottom: '1px solid var(--border-color)' }}>
                <th style={{ padding: '1rem 0', color: 'var(--text-muted)' }}>Client</th>
                <th style={{ padding: '1rem 0', color: 'var(--text-muted)' }}>Medium</th>
                <th style={{ padding: '1rem 0', color: 'var(--text-muted)' }}>Budget</th>
                <th style={{ padding: '1rem 0', color: 'var(--text-muted)' }}>Status</th>
              </tr>
            </thead>
            <tbody>
              <tr style={{ borderBottom: '1px solid rgba(255,255,255,0.05)' }}>
                <td style={{ padding: '1rem 0' }}>Sarah Jenkins</td>
                <td style={{ padding: '1rem 0' }}>Oil on Canvas</td>
                <td style={{ padding: '1rem 0' }}>$1,000 - $2,500</td>
                <td style={{ padding: '1rem 0' }}><span style={{ color: 'var(--accent-gold)' }}>Reviewing</span></td>
              </tr>
              <tr style={{ borderBottom: '1px solid rgba(255,255,255,0.05)' }}>
                <td style={{ padding: '1rem 0' }}>Michael Chen</td>
                <td style={{ padding: '1rem 0' }}>Digital Art</td>
                <td style={{ padding: '1rem 0' }}>$500 - $1,000</td>
                <td style={{ padding: '1rem 0' }}><span style={{ color: '#4caf50' }}>In Progress</span></td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </motion.div>
  );
};

export default VendorDashboard;
