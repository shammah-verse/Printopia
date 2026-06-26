import React from 'react';

const AdminOrders = () => {
  return (
    <div>
      <h2 style={{ marginBottom: '2rem' }}>Order Management</h2>
      <div className="glass-panel" style={{ padding: '3rem', textAlign: 'center' }}>
        <svg viewBox="0 0 24 24" width="48" height="48" stroke="var(--text-muted)" strokeWidth="1.5" fill="none" style={{ marginBottom: '1rem' }}>
          <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"></path>
          <polyline points="14 2 14 8 20 8"></polyline>
          <line x1="16" y1="13" x2="8" y2="13"></line>
          <line x1="16" y1="17" x2="8" y2="17"></line>
          <polyline points="10 9 9 9 8 9"></polyline>
        </svg>
        <h3 style={{ color: 'var(--text-dark)' }}>Order System Offline</h3>
        <p style={{ color: 'var(--text-muted)', maxWidth: '400px', margin: '1rem auto 0' }}>
          The backend order processing system is currently being built. Order management will be available once the Spring Boot API is connected.
        </p>
      </div>
    </div>
  );
};

export default AdminOrders;
