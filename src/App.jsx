import React from 'react';
import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import { AnimatePresence } from 'framer-motion';
import Header from './components/Header';
import Footer from './components/Footer';
import Toast from './components/Toast';
import Home from './pages/Home';
import Gallery from './pages/Gallery';
import Commissions from './pages/Commissions';
import About from './pages/About';
import Contact from './pages/Contact';
import ProductDetails from './pages/ProductDetails';
import Cart from './pages/Cart';
import Wishlist from './pages/Wishlist';
import Shipping from './pages/Shipping';
import Returns from './pages/Returns';
import Checkout from './pages/Checkout';
import Receipt from './pages/Receipt';
import AdminLayout from './pages/admin/AdminLayout';
import AdminDashboard from './pages/admin/AdminDashboard';
import AdminProducts from './pages/admin/AdminProducts';
import AdminOrders from './pages/admin/AdminOrders';
import JoinArtist from './pages/JoinArtist';
import ArtistPortfolio from './pages/ArtistPortfolio';
import VendorLayout from './pages/vendor/VendorLayout';
import VendorDashboard from './pages/vendor/VendorDashboard';
import PlaceholderPage from './pages/PlaceholderPage';
import './App.css';

const AnimatedRoutes = () => {
  const location = useLocation();
  
  return (
    <AnimatePresence mode="wait">
      <Routes location={location} key={location.pathname}>
        <Route path="/" element={<Home />} />
        <Route path="/gallery" element={<Gallery />} />
        <Route path="/product/:id" element={<ProductDetails />} />
        <Route path="/commissions" element={<Commissions />} />
        <Route path="/cart" element={<Cart />} />
        <Route path="/wishlist" element={<Wishlist />} />
        <Route path="/about" element={<About />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/artists" element={<About />} />
        <Route path="/artist/:name" element={<ArtistPortfolio />} />
        <Route path="/join" element={<JoinArtist />} />
        <Route path="/faq" element={<Home />} />
        <Route path="/shipping" element={<Shipping />} />
        <Route path="/returns" element={<Returns />} />
        <Route path="/checkout" element={<Checkout />} />
        <Route path="/receipt" element={<Receipt />} />
        
        {/* Admin Routes */}
        <Route path="/admin" element={<AdminLayout />}>
          <Route index element={<AdminDashboard />} />
          <Route path="products" element={<AdminProducts />} />
          <Route path="orders" element={<AdminOrders />} />
        </Route>

        {/* Vendor Routes */}
        <Route path="/vendor" element={<VendorLayout />}>
          <Route index element={<VendorDashboard />} />
          <Route path="portfolio" element={<PlaceholderPage title="My Portfolio" />} />
          <Route path="commissions" element={<PlaceholderPage title="Commission Requests" />} />
        </Route>
        
        {/* Fallback route */}
        <Route path="*" element={<Home />} />
      </Routes>
    </AnimatePresence>
  );
};

const MainLayout = ({ children }) => {
  const location = useLocation();
  const isAdmin = location.pathname.startsWith('/admin') || location.pathname.startsWith('/vendor');

  if (isAdmin) {
    return <AnimatedRoutes />;
  }

  return (
    <div className="app-container">
      <Header />
      <main className="main-content">
        <AnimatedRoutes />
      </main>
      <Footer />
      <Toast />
    </div>
  );
};

function App() {
  return (
    <Router>
      <MainLayout />
    </Router>
  );
}

export default App;
