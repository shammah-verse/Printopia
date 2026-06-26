import React from 'react';
import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import { AnimatePresence } from 'framer-motion';
import Header from './components/Header';
import Footer from './components/Footer';
import Toast from './components/Toast';
import Home from './pages/Home';
import Gallery from './pages/Gallery';
import Commissions from './pages/Commissions';
import ProductDetails from './pages/ProductDetails';
import Cart from './pages/Cart';
import Wishlist from './pages/Wishlist';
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
        <Route path="/about" element={<PlaceholderPage title="About Us" description="Learn more about the story behind Printopia and our mission to celebrate African culture." />} />
        <Route path="/contact" element={<PlaceholderPage title="Contact Us" description="Get in touch with our team for any inquiries or support." />} />
        <Route path="/artists" element={<PlaceholderPage title="Our Artists" description="Meet the talented creators behind our stunning collection." />} />
        <Route path="/faq" element={<PlaceholderPage title="Common Questions" description="Find answers to frequently asked questions about our artwork, shipping, and commissions." />} />
        <Route path="/shipping" element={<PlaceholderPage title="Shipping Policy" description="Information regarding our complimentary global shipping, crating, and insurance." />} />
        <Route path="/returns" element={<PlaceholderPage title="Returns & Refunds" description="Our policies on returning artwork and requesting refunds." />} />
        {/* Fallback route */}
        <Route path="*" element={<Home />} />
      </Routes>
    </AnimatePresence>
  );
};

function App() {
  return (
    <Router>
      <div className="app-container">
        <Header />
        <main className="main-content">
          <AnimatedRoutes />
        </main>
        <Footer />
        <Toast />
      </div>
    </Router>
  );
}

export default App;
