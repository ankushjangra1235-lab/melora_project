import React, { useState } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import ProblemSolution from './components/ProblemSolution';
import ProductCatalog from './components/ProductCatalog';
import CustomGiftBoxBuilder from './components/CustomGiftBoxBuilder';
import AboutUs from './components/AboutUs';
import WhyChooseMelora from './components/WhyChooseMelora';
import SpecialityGifting from './components/SpecialityGifting';
import QualityAndCommitment from './components/QualityAndCommitment';
import InnovationRoadmap from './components/InnovationRoadmap';
import FAQSection from './components/FAQSection';
import ContactSection from './components/ContactSection';
import CartDrawer from './components/CartDrawer';
import ProductDetailModal from './components/ProductDetailModal';
import FlavorQuizModal from './components/FlavorQuizModal';
import Footer from './components/Footer';
import { PRODUCTS } from './data/products';

export default function App() {
  const [cartItems, setCartItems] = useState([
    {
      ...PRODUCTS[0],
      quantity: 1,
    }
  ]);
  const [cartOpen, setCartOpen] = useState(false);
  const [quizOpen, setQuizOpen] = useState(false);
  const [quickViewProduct, setQuickViewProduct] = useState(null);
  const [activeTab, setActiveTab] = useState('home');
  const [prefillSubject, setPrefillSubject] = useState('');

  // Cart Handlers
  const handleAddToCart = (product) => {
    setCartItems((prevItems) => {
      const existingIdx = prevItems.findIndex((item) => item.id === product.id && !item.customDetails);
      if (existingIdx > -1) {
        const updated = [...prevItems];
        updated[existingIdx].quantity = (updated[existingIdx].quantity || 1) + 1;
        return updated;
      }
      return [...prevItems, { ...product, quantity: 1 }];
    });
  };

  const handleAddCustomBoxToCart = (customBox) => {
    setCartItems((prevItems) => [...prevItems, { ...customBox, quantity: 1 }]);
    setCartOpen(true);
  };

  const handleUpdateQuantity = (index, newQty) => {
    if (newQty <= 0) {
      handleRemoveItem(index);
      return;
    }
    setCartItems((prevItems) => {
      const updated = [...prevItems];
      updated[index].quantity = newQty;
      return updated;
    });
  };

  const handleRemoveItem = (index) => {
    setCartItems((prevItems) => {
      const updated = [...prevItems];
      updated.splice(index, 1);
      return updated;
    });
  };

  const handleClearCart = () => {
    setCartItems([]);
  };

  const scrollToSection = (id) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleOpenContactWithSubject = (subject) => {
    setPrefillSubject(subject);
    scrollToSection('contact');
  };

  return (
    <div className="min-h-screen bg-ivory-100 text-cocoa-700 font-sans selection:bg-gold-500 selection:text-white">
      
      {/* Sticky Navigation */}
      <Navbar
        cartCount={cartItems.reduce((acc, item) => acc + (item.quantity || 1), 0)}
        onOpenCart={() => setCartOpen(true)}
        onOpenQuiz={() => setQuizOpen(true)}
        activeTab={activeTab}
        setActiveTab={setActiveTab}
      />

      <main id="home">
        {/* Hero Section */}
        <Hero
          onExplore={() => scrollToSection('shop')}
          onShopNow={() => scrollToSection('shop')}
          onDiscover={() => scrollToSection('about')}
          onBuildCustomBox={() => scrollToSection('custom-box')}
        />

        {/* Problem & Solution Interactive Section */}
        <ProblemSolution
          onBuildCustomBox={() => scrollToSection('custom-box')}
        />

        {/* Product Catalog & Collections */}
        <ProductCatalog
          onAddToCart={handleAddToCart}
          onQuickView={(product) => setQuickViewProduct(product)}
        />

        {/* Centerpiece: Interactive Custom Gift Box Builder */}
        <CustomGiftBoxBuilder
          onAddCustomBoxToCart={handleAddCustomBoxToCart}
        />

        {/* Why Choose MELORA & Comparison Matrix */}
        <WhyChooseMelora />

        {/* Speciality Gifting & Bulk Order Estimator */}
        <SpecialityGifting
          onBuildCustomBox={() => scrollToSection('custom-box')}
          onOpenContactWithSubject={handleOpenContactWithSubject}
        />

        {/* About Us (The Story, Mission, Vision) */}
        <AboutUs />

        {/* Scalable Startup Innovation Roadmap */}
        <InnovationRoadmap />

        {/* Quality, Standards & FSSAI Notice */}
        <QualityAndCommitment />

        {/* Frequently Asked Questions */}
        <FAQSection />

        {/* Contact Us & Enquiry Forms */}
        <ContactSection
          prefillSubject={prefillSubject}
        />
      </main>

      {/* Footer */}
      <Footer
        onNavigate={(tab) => {
          if (tab === 'collections') scrollToSection('shop');
          else if (tab === 'our-story') scrollToSection('about');
          else scrollToSection(tab);
        }}
      />

      {/* Slide-out Cart Drawer */}
      <CartDrawer
        isOpen={cartOpen}
        onClose={() => setCartOpen(false)}
        cartItems={cartItems}
        onUpdateQuantity={handleUpdateQuantity}
        onRemoveItem={handleRemoveItem}
        onClearCart={handleClearCart}
      />

      {/* Quick View Product Modal */}
      <ProductDetailModal
        product={quickViewProduct}
        onClose={() => setQuickViewProduct(null)}
        onAddToCart={handleAddToCart}
      />

      {/* Interactive Taste Quiz Modal */}
      <FlavorQuizModal
        isOpen={quizOpen}
        onClose={() => setQuizOpen(false)}
        onAddToCart={handleAddToCart}
        onQuickView={(product) => setQuickViewProduct(product)}
      />

    </div>
  );
}
