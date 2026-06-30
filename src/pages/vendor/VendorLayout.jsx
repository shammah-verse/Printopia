import React from 'react';
import { Outlet, Link, useLocation } from 'react-router-dom';
import '../admin/AdminLayout.css'; // Reuse admin styling for consistency

const VendorLayout = () => {
  const location = useLocation();

  return (
    <div className="admin-layout">
      {/* Sidebar */}
      <aside className="admin-sidebar bg-dark">
        <div className="admin-logo">
          <Link to="/">Printopia</Link>
          <span className="admin-badge" style={{ background: 'var(--accent-gold)' }}>ARTIST</span>
        </div>
        
        <nav className="admin-nav">
          <Link 
            to="/vendor" 
            className={`admin-nav-link ${location.pathname === '/vendor' ? 'active' : ''}`}
          >
            Dashboard
          </Link>
          <Link 
            to="/vendor/portfolio" 
            className={`admin-nav-link ${location.pathname.includes('/vendor/portfolio') ? 'active' : ''}`}
          >
            My Portfolio
          </Link>
          <Link 
            to="/vendor/commissions" 
            className={`admin-nav-link ${location.pathname.includes('/vendor/commissions') ? 'active' : ''}`}
          >
            Commission Requests
          </Link>
        </nav>
        
        <div className="admin-logout">
          <Link to="/" className="btn-secondary w-100" style={{ padding: '0.75rem' }}>Back to Store</Link>
        </div>
      </aside>

      {/* Main Content */}
      <main className="admin-main">
        <header className="admin-header">
          <h2>Artist Portal</h2>
          <div className="admin-user">
            <span>Welcome, Creator</span>
            <div className="admin-avatar">C</div>
          </div>
        </header>
        
        <div className="admin-content">
          <Outlet />
        </div>
      </main>
    </div>
  );
};

export default VendorLayout;
