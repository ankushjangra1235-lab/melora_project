import React, { useState, useEffect } from 'react';
import { ShoppingBag, Heart, Sparkles, Menu, X, ChevronDown, Phone, MapPin, Search } from 'lucide-react';

export default function Navbar({ cartCount, onOpenCart, onOpenQuiz, activeTab, setActiveTab }) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [collectionsDropdownOpen, setCollectionsDropdownOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { id: 'home', label: 'Home' },
    { id: 'shop', label: 'Shop & Collections' },
    { id: 'custom-box', label: '✨ Build Custom Box', highlight: true },
    { id: 'why-melora', label: 'Why MELORA' },
    { id: 'gifting', label: 'Gifting' },
    { id: 'about', label: 'Our Story' },
    { id: 'innovation', label: 'Future & Quality' },
    { id: 'contact', label: 'Contact' },
  ];

  const handleNavClick = (id) => {
    setActiveTab(id);
    setMobileMenuOpen(false);
    setCollectionsDropdownOpen(false);
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <header className="sticky top-0 z-40 transition-all duration-300">
      {/* Top Luxury Announcement Bar */}
      <div className="bg-cocoa-900 text-ivory-200 text-xs py-2 px-4 border-b border-gold-500/20">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-2 text-center sm:text-left">
          <div className="flex items-center gap-2 justify-center">
            <span className="inline-block w-2 h-2 rounded-full bg-gold-400 animate-ping" />
            <span className="font-medium tracking-wide">
              ❄️ <strong className="text-gold-400">Zero-Melt Cold-Chain Delivery:</strong> Insulated thermal protection across India on all orders
            </span>
          </div>
          <div className="flex items-center gap-4 text-[11px] text-caramel-300">
            <span className="flex items-center gap-1">
              <MapPin className="w-3 h-3 text-gold-400" /> Handcrafted in Haryana, India
            </span>
            <span className="hidden md:inline">|</span>
            <button 
              onClick={onOpenQuiz}
              className="text-gold-400 hover:text-gold-300 flex items-center gap-1 font-semibold underline decoration-gold-400/50 underline-offset-2"
            >
              <Sparkles className="w-3 h-3" /> Find Your Chocolate Match
            </button>
          </div>
        </div>
      </div>

      {/* Main Luxury Navigation */}
      <nav className={`transition-all duration-300 ${
        isScrolled 
          ? 'bg-cocoa-800/95 backdrop-blur-md shadow-2xl border-b border-gold-500/30 py-3' 
          : 'bg-cocoa-800 text-ivory-100 py-4 border-b border-gold-500/20'
      }`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
          
          {/* Logo & Slogan */}
          <button 
            onClick={() => handleNavClick('home')}
            className="text-left group flex items-center gap-3 focus:outline-none"
          >
            <div className="w-10 h-10 rounded-full border border-gold-500/60 bg-gradient-to-br from-cocoa-700 to-cocoa-900 flex items-center justify-center shadow-lg group-hover:scale-105 transition-transform duration-300">
              <span className="font-serif font-bold text-xl text-gold-400">M</span>
            </div>
            <div>
              <span className="font-serif text-2xl sm:text-3xl font-bold tracking-[0.18em] text-ivory-100 group-hover:text-gold-300 transition-colors">
                MELORA
              </span>
              <p className="text-[10px] tracking-[0.25em] text-gold-400/90 uppercase font-sans font-medium -mt-1">
                Made to Melt Your Heart
              </p>
            </div>
          </button>

          {/* Desktop Navigation Links */}
          <div className="hidden lg:flex items-center gap-6">
            {navLinks.map((link) => (
              <button
                key={link.id}
                onClick={() => handleNavClick(link.id)}
                className={`text-sm tracking-wide transition-all duration-200 py-1.5 px-2 relative group font-medium ${
                  link.highlight
                    ? 'text-gold-300 bg-gold-500/10 hover:bg-gold-500/20 px-3 py-1 rounded-full border border-gold-500/30'
                    : 'text-ivory-200 hover:text-gold-400'
                }`}
              >
                {link.label}
                {!link.highlight && (
                  <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-gold-400 transition-all duration-300 group-hover:w-full" />
                )}
              </button>
            ))}
          </div>

          {/* Action Buttons */}
          <div className="flex items-center gap-3">
            <button
              onClick={onOpenQuiz}
              className="hidden sm:flex items-center gap-1.5 text-xs font-semibold px-3 py-2 rounded-full border border-gold-500/40 text-gold-300 hover:bg-gold-500/10 transition-colors"
              title="Chocolate Quiz"
            >
              <Sparkles className="w-3.5 h-3.5 text-gold-400" />
              <span>Taste Quiz</span>
            </button>

            {/* Shopping Bag Button with Badge */}
            <button
              onClick={onOpenCart}
              className="relative p-2.5 rounded-full bg-gold-500/15 border border-gold-500/30 hover:bg-gold-500/25 text-gold-400 hover:text-gold-300 transition-all duration-200 flex items-center justify-center focus:outline-none"
              aria-label="View Shopping Bag"
            >
              <ShoppingBag className="w-5 h-5" />
              {cartCount > 0 && (
                <span className="absolute -top-1 -right-1 bg-ruby-500 text-white font-bold text-[11px] w-5 h-5 rounded-full flex items-center justify-center shadow-md animate-bounce">
                  {cartCount}
                </span>
              )}
            </button>

            {/* Mobile Menu Toggle */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="lg:hidden p-2 text-ivory-200 hover:text-gold-400 focus:outline-none"
              aria-label="Toggle Navigation"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>

        </div>

        {/* Mobile Dropdown Menu */}
        {mobileMenuOpen && (
          <div className="lg:hidden bg-cocoa-900 border-b border-gold-500/30 px-4 pt-3 pb-6 space-y-2 animate-fadeIn">
            {navLinks.map((link) => (
              <button
                key={link.id}
                onClick={() => handleNavClick(link.id)}
                className={`w-full text-left py-2.5 px-3 rounded-lg text-sm font-medium transition-colors ${
                  link.highlight
                    ? 'bg-gold-500/20 text-gold-300 font-semibold border border-gold-500/30'
                    : 'text-ivory-200 hover:bg-cocoa-800 hover:text-gold-400'
                }`}
              >
                {link.label}
              </button>
            ))}
            <div className="pt-3 border-t border-gold-500/20 flex flex-col gap-2">
              <button
                onClick={() => {
                  onOpenQuiz();
                  setMobileMenuOpen(false);
                }}
                className="w-full text-center py-2.5 px-4 bg-gold-500 text-cocoa-900 font-semibold rounded-lg text-sm flex items-center justify-center gap-2"
              >
                <Sparkles className="w-4 h-4" /> Take Chocolate Taste Quiz
              </button>
            </div>
          </div>
        )}
      </nav>
    </header>
  );
}
