import React from 'react';
import { Heart, Sparkles, MapPin, Mail, Phone, ShieldCheck } from 'lucide-react';

const InstagramIcon = ({ className = "w-4 h-4" }) => (
  <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <rect width="20" height="20" x="2" y="2" rx="5" ry="5"/>
    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/>
    <line x1="17.5" x2="17.51" y1="6.5" y2="6.5"/>
  </svg>
);

export default function Footer({ onNavigate }) {
  return (
    <footer className="bg-cocoa-950 text-ivory-100 border-t border-gold-500/30 pt-16 pb-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Brand Top Row */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 pb-12 border-b border-gold-500/20">
          
          {/* Logo & Manifesto */}
          <div className="lg:col-span-5 space-y-4 text-left">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full border border-gold-400 bg-cocoa-800 flex items-center justify-center text-gold-400 font-serif font-bold text-xl shadow-lg">
                M
              </div>
              <div>
                <span className="font-serif text-3xl font-bold tracking-[0.2em] text-ivory-100 block">
                  MELORA
                </span>
                <span className="text-[11px] tracking-[0.25em] text-gold-400 uppercase font-sans font-medium block -mt-1">
                  Made to Melt Your Heart
                </span>
              </div>
            </div>

            <p className="text-xs sm:text-sm text-caramel-300 font-light leading-relaxed max-w-sm">
              PREMIUM CHOCOLATES · BEAUTIFUL EXPERIENCES. Where every chocolate tells a story of taste, creativity and happiness. Handcrafted with 100% pure cocoa butter in Haryana, India.
            </p>

            <div className="pt-2 flex items-center gap-2 text-xs text-caramel-400">
              <ShieldCheck className="w-4 h-4 text-gold-400" />
              <span>Zero-Melt Cold-Chain Certified Dispatch</span>
            </div>
          </div>

          {/* Quick Links */}
          <div className="lg:col-span-2 space-y-3 text-left">
            <h4 className="font-serif font-bold text-sm text-gold-400 uppercase tracking-wider">
              Navigation
            </h4>
            <ul className="space-y-2 text-xs text-caramel-200">
              {['Home', 'About', 'Shop', 'Collections', 'Gifting', 'Our Story', 'Contact'].map((item) => (
                <li key={item}>
                  <button
                    onClick={() => onNavigate(item.toLowerCase().replace(' ', '-'))}
                    className="hover:text-gold-300 transition-colors"
                  >
                    {item}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Collections */}
          <div className="lg:col-span-2 space-y-3 text-left">
            <h4 className="font-serif font-bold text-sm text-gold-400 uppercase tracking-wider">
              Collections
            </h4>
            <ul className="space-y-2 text-xs text-caramel-200">
              <li>01. Designer Chocolates</li>
              <li>02. Dry Fruit Chocolates</li>
              <li>03. Signature Bars</li>
              <li>04. Stuffed Chocolates</li>
              <li>05. Gift Hampers</li>
              <li>06. Custom Monograms</li>
            </ul>
          </div>

          {/* Contact & Workshop */}
          <div className="lg:col-span-3 space-y-3 text-left">
            <h4 className="font-serif font-bold text-sm text-gold-400 uppercase tracking-wider">
              Headquarters
            </h4>
            <div className="space-y-2 text-xs text-caramel-300">
              <p className="flex items-start gap-2">
                <MapPin className="w-4 h-4 text-gold-400 shrink-0 mt-0.5" />
                <span>Haryana, India (Temperature-controlled laboratory)</span>
              </p>
              <p className="flex items-center gap-2">
                <Mail className="w-4 h-4 text-gold-400 shrink-0" />
                <a href="mailto:contact@melorachocolates.com" className="hover:text-gold-300">
                  contact@melorachocolates.com
                </a>
              </p>
              <p className="flex items-center gap-2">
                <Phone className="w-4 h-4 text-gold-400 shrink-0" />
                <span>+91 98765 43210</span>
              </p>
              <p className="flex items-center gap-2">
                <InstagramIcon className="w-4 h-4 text-gold-400 shrink-0" />
                <span>@melorachocolates</span>
              </p>
            </div>
          </div>

        </div>

        {/* Regulatory & FSSAI Compliance Disclaimer (Section 11) */}
        <div className="py-6 border-b border-gold-500/20 text-[11px] text-caramel-400/80 leading-relaxed text-left">
          <p>
            <strong className="text-gold-400">Statutory Notice & Food Standards Compliance:</strong> MELORA products are prepared using hygienic European tempering protocols and 100% pure cocoa butter. FSSAI registration details and statutory compliance markings (batch number, net quantity, nutrition panel, allergen declaration) are applied on every packaged dispatch. Free of hydrogenated palm oils.
          </p>
        </div>

        {/* Bottom copyright */}
        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between text-xs text-caramel-400 gap-4">
          <p>© {new Date().getFullYear()} MELORA Confectioneries. All rights reserved.</p>
          <div className="flex items-center gap-4">
            <span className="hover:text-gold-300 cursor-pointer">Privacy Policy</span>
            <span>•</span>
            <span className="hover:text-gold-300 cursor-pointer">Shipping & Zero-Melt Policy</span>
            <span>•</span>
            <span className="hover:text-gold-300 cursor-pointer">Terms of Service</span>
          </div>
        </div>

      </div>
    </footer>
  );
}
