import React from 'react';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

const data = [
  { name: 'Mon', sales: 4000 },
  { name: 'Tue', sales: 3000 },
  { name: 'Wed', sales: 5000 },
  { name: 'Thu', sales: 2780 },
  { name: 'Fri', sales: 6890 },
  { name: 'Sat', sales: 8390 },
  { name: 'Sun', sales: 10490 },
];

const recentOrders = [
  { id: 'ORD-001', customer: 'John Doe', amount: 1250, status: 'Completed', date: 'Oct 24, 2023' },
  { id: 'ORD-002', customer: 'Jane Smith', amount: 850, status: 'Processing', date: 'Oct 24, 2023' },
  { id: 'ORD-003', customer: 'Kwame Mensah', amount: 3200, status: 'Pending', date: 'Oct 23, 2023' },
  { id: 'ORD-004', customer: 'Elena Rossi', amount: 450, status: 'Completed', date: 'Oct 23, 2023' },
];

const AdminDashboard = () => {
  return (
    <div>
      {/* KPI Metrics */}
      <div className="metrics-grid">
        <div className="metric-card glass-panel">
          <div className="metric-header">
            <span>Total Revenue</span>
            <svg viewBox="0 0 24 24" width="20" height="20" stroke="currentColor" strokeWidth="2" fill="none"><line x1="12" y1="1" x2="12" y2="23"></line><path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"></path></svg>
          </div>
          <div className="metric-value">$34,500</div>
          <div className="metric-trend trend-up">
            <svg viewBox="0 0 24 24" width="16" height="16" stroke="currentColor" strokeWidth="2" fill="none"><polyline points="23 6 13.5 15.5 8.5 10.5 1 18"></polyline><polyline points="17 6 23 6 23 12"></polyline></svg>
            <span>+12.5% from last week</span>
          </div>
        </div>
        
        <div className="metric-card glass-panel">
          <div className="metric-header">
            <span>Active Orders</span>
            <svg viewBox="0 0 24 24" width="20" height="20" stroke="currentColor" strokeWidth="2" fill="none"><circle cx="9" cy="21" r="1"></circle><circle cx="20" cy="21" r="1"></circle><path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"></path></svg>
          </div>
          <div className="metric-value">42</div>
          <div className="metric-trend trend-up">
            <svg viewBox="0 0 24 24" width="16" height="16" stroke="currentColor" strokeWidth="2" fill="none"><polyline points="23 6 13.5 15.5 8.5 10.5 1 18"></polyline><polyline points="17 6 23 6 23 12"></polyline></svg>
            <span>+5% from last week</span>
          </div>
        </div>

        <div className="metric-card glass-panel">
          <div className="metric-header">
            <span>Unique Customers</span>
            <svg viewBox="0 0 24 24" width="20" height="20" stroke="currentColor" strokeWidth="2" fill="none"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"></path><circle cx="9" cy="7" r="4"></circle><path d="M23 21v-2a4 4 0 0 0-3-3.87"></path><path d="M16 3.13a4 4 0 0 1 0 7.75"></path></svg>
          </div>
          <div className="metric-value">1,280</div>
          <div className="metric-trend trend-up">
            <svg viewBox="0 0 24 24" width="16" height="16" stroke="currentColor" strokeWidth="2" fill="none"><polyline points="23 6 13.5 15.5 8.5 10.5 1 18"></polyline><polyline points="17 6 23 6 23 12"></polyline></svg>
            <span>+18% from last week</span>
          </div>
        </div>
      </div>

      {/* Chart Section */}
      <div className="chart-container glass-panel">
        <h3 style={{ marginBottom: '2rem' }}>Sales Overview (Last 7 Days)</h3>
        <div style={{ width: '100%', height: 350 }}>
          <ResponsiveContainer>
            <AreaChart data={data} margin={{ top: 10, right: 30, left: 0, bottom: 0 }}>
              <defs>
                <linearGradient id="colorSales" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="var(--accent-gold)" stopOpacity={0.8}/>
                  <stop offset="95%" stopColor="var(--accent-gold)" stopOpacity={0}/>
                </linearGradient>
              </defs>
              <XAxis dataKey="name" stroke="var(--text-muted)" />
              <YAxis stroke="var(--text-muted)" />
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(0,0,0,0.1)" vertical={false} />
              <Tooltip 
                contentStyle={{ backgroundColor: 'var(--bg-cream)', border: '1px solid var(--border-color)', borderRadius: '8px', color: 'var(--text-dark)' }} 
                itemStyle={{ color: 'var(--accent-gold)' }}
              />
              <Area type="monotone" dataKey="sales" stroke="var(--accent-gold)" fillOpacity={1} fill="url(#colorSales)" />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Recent Orders Table */}
      <div className="admin-table-container">
        <div style={{ padding: '1.5rem', borderBottom: '1px solid var(--border-color)', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <h3 style={{ margin: 0 }}>Recent Orders</h3>
        </div>
        <table className="admin-table">
          <thead>
            <tr>
              <th>Order ID</th>
              <th>Customer</th>
              <th>Date</th>
              <th>Amount</th>
              <th>Status</th>
            </tr>
          </thead>
          <tbody>
            {recentOrders.map((order) => (
              <tr key={order.id}>
                <td style={{ fontWeight: 600, color: 'var(--accent-gold)' }}>{order.id}</td>
                <td>{order.customer}</td>
                <td>{order.date}</td>
                <td style={{ fontWeight: 500 }}>${order.amount}</td>
                <td>
                  <span className={`status-badge ${order.status === 'Completed' ? 'status-instock' : 'status-outofstock'}`}>
                    {order.status}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default AdminDashboard;
