import React, { useState, useEffect } from 'react';
import { Mail, Phone, MapPin, MessageCircle, Send, CheckCircle2, Sparkles, Handshake, HeartHandshake } from 'lucide-react';

const InstagramIcon = ({ className = "w-5 h-5" }) => (
  <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <rect width="20" height="20" x="2" y="2" rx="5" ry="5"/>
    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/>
    <line x1="17.5" x2="17.51" y1="6.5" y2="6.5"/>
  </svg>
);

export default function ContactSection({ prefillSubject }) {
  const [activeFormType, setActiveFormType] = useState('general'); // 'general', 'enquiry', 'collaborate'
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    subject: prefillSubject || 'General Chocolate Enquiry',
    message: '',
    city: '',
    orderType: 'Personal Gifting',
  });
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    if (prefillSubject) {
      setFormData(prev => ({ ...prev, subject: prefillSubject }));
      setActiveFormType('enquiry');
    }
  }, [prefillSubject]);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => {
      setSubmitted(false);
      setFormData({
        name: '',
        email: '',
        phone: '',
        subject: 'General Chocolate Enquiry',
        message: '',
        city: '',
        orderType: 'Personal Gifting',
      });
    }, 4000);
  };

  return (
    <section id="contact" className="py-24 bg-ivory-200 border-t border-caramel-300 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-xs font-bold tracking-[0.2em] text-gold-600 uppercase">
            Let's Make Life Sweeter!
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold text-cocoa-700 mt-2">
            Connect With MELORA
          </h2>
          <p className="mt-4 text-base sm:text-lg text-cocoa-600 font-light leading-relaxed">
            Whether you are looking for a thoughtful gift, a personalised chocolate collection or a business collaboration, MELORA would love to connect with you.
          </p>

          {/* Quick Action Toggle Buttons from prompt: Contact Us | Place an Enquiry | Collaborate With Us */}
          <div className="flex flex-wrap justify-center gap-2 sm:gap-3 mt-8">
            {[
              { id: 'general', label: 'Contact Us', icon: Mail },
              { id: 'enquiry', label: 'Place an Enquiry', icon: MessageCircle },
              { id: 'collaborate', label: 'Collaborate With Us', icon: Handshake },
            ].map(tab => {
              const Icon = tab.icon;
              const isSelected = activeFormType === tab.id;
              return (
                <button
                  key={tab.id}
                  onClick={() => {
                    setActiveFormType(tab.id);
                    if (tab.id === 'collaborate') setFormData(prev => ({ ...prev, subject: 'Partnership / Collaboration Enquiry' }));
                    if (tab.id === 'enquiry') setFormData(prev => ({ ...prev, subject: 'Bulk / Custom Order Enquiry' }));
                  }}
                  className={`flex items-center gap-2 px-5 py-2.5 rounded-full text-xs sm:text-sm font-bold transition-all ${
                    isSelected
                      ? 'bg-cocoa-700 text-gold-300 shadow-md scale-105'
                      : 'bg-white text-cocoa-700 border border-caramel-300 hover:border-gold-500 hover:bg-caramel-100'
                  }`}
                >
                  <Icon className="w-4 h-4" />
                  <span>{tab.label}</span>
                </button>
              );
            })}
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          
          {/* Left Column: Official Brand Contact Details */}
          <div className="lg:col-span-5 space-y-6">
            <div className="bg-cocoa-800 text-ivory-100 rounded-3xl p-8 border border-gold-500/30 shadow-xl space-y-6">
              <div>
                <span className="text-[11px] text-gold-400 uppercase tracking-widest font-mono">
                  Official Brand Contact
                </span>
                <h3 className="font-serif text-2xl font-bold text-ivory-100 mt-1">
                  MELORA Chocolates
                </h3>
                <p className="text-xs text-caramel-300 mt-1">
                  Made to Melt Your Heart · Haryana, India
                </p>
              </div>

              <div className="space-y-4 pt-2 border-t border-gold-500/20 text-sm">
                
                {/* Location */}
                <div className="flex items-start gap-3.5">
                  <div className="w-10 h-10 rounded-xl bg-cocoa-900 border border-gold-500/30 flex items-center justify-center shrink-0 text-gold-400">
                    <MapPin className="w-5 h-5" />
                  </div>
                  <div>
                    <span className="text-[11px] text-caramel-400 uppercase tracking-wider block">Headquarters & Workshop</span>
                    <strong className="text-ivory-100 font-medium">Haryana, India</strong>
                    <span className="text-xs text-caramel-300 block">Temperature-controlled artisan confectionery lab</span>
                  </div>
                </div>

                {/* Email */}
                <div className="flex items-start gap-3.5">
                  <div className="w-10 h-10 rounded-xl bg-cocoa-900 border border-gold-500/30 flex items-center justify-center shrink-0 text-gold-400">
                    <Mail className="w-5 h-5" />
                  </div>
                  <div>
                    <span className="text-[11px] text-caramel-400 uppercase tracking-wider block">Business Email</span>
                    <a href="mailto:contact@melorachocolates.com" className="text-gold-300 hover:text-gold-200 font-medium hover:underline">
                      contact@melorachocolates.com
                    </a>
                  </div>
                </div>

                {/* Phone */}
                <div className="flex items-start gap-3.5">
                  <div className="w-10 h-10 rounded-xl bg-cocoa-900 border border-gold-500/30 flex items-center justify-center shrink-0 text-gold-400">
                    <Phone className="w-5 h-5" />
                  </div>
                  <div>
                    <span className="text-[11px] text-caramel-400 uppercase tracking-wider block">Phone & WhatsApp Support</span>
                    <a href="tel:+919876543210" className="text-ivory-100 hover:text-gold-300 font-medium">
                      +91 98765 43210
                    </a>
                    <span className="text-xs text-caramel-300 block">Mon – Sat, 10:00 AM – 7:00 PM IST</span>
                  </div>
                </div>

                {/* Instagram */}
                <div className="flex items-start gap-3.5">
                  <div className="w-10 h-10 rounded-xl bg-cocoa-900 border border-gold-500/30 flex items-center justify-center shrink-0 text-gold-400">
                    <InstagramIcon className="w-5 h-5" />
                  </div>
                  <div>
                    <span className="text-[11px] text-caramel-400 uppercase tracking-wider block">Instagram</span>
                    <a 
                      href="https://instagram.com" 
                      target="_blank" 
                      rel="noreferrer" 
                      className="text-gold-300 hover:text-gold-200 font-medium hover:underline"
                    >
                      @melorachocolates
                    </a>
                    <span className="text-xs text-caramel-300 block">Tag us in your sweetest moments</span>
                  </div>
                </div>

              </div>

              {/* Direct WhatsApp Pill */}
              <div className="pt-2">
                <a
                  href="https://wa.me/919876543210?text=Hi%20MELORA,%20I%20would%20like%20to%20enquire%20about%20your%20chocolates"
                  target="_blank"
                  rel="noreferrer"
                  className="w-full py-3 px-4 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs flex items-center justify-center gap-2 transition-all shadow-md"
                >
                  <MessageCircle className="w-4 h-4" />
                  <span>Chat With Our Master Chocolatier on WhatsApp</span>
                </a>
              </div>

            </div>
          </div>

          {/* Right Column: Interactive Form */}
          <div className="lg:col-span-7 bg-white rounded-3xl p-8 sm:p-10 shadow-xl border border-caramel-300">
            <h3 className="font-serif text-2xl font-bold text-cocoa-700">
              {activeFormType === 'collaborate' && 'Collaborate With MELORA'}
              {activeFormType === 'enquiry' && 'Place a Bulk / Custom Gifting Enquiry'}
              {activeFormType === 'general' && 'Send Us a Message'}
            </h3>
            <p className="text-xs text-cocoa-500 mt-1 mb-6">
              Fill in your requirements below and our team will get back to you within 4 hours.
            </p>

            {submitted ? (
              <div className="p-8 rounded-2xl bg-emerald-50 border border-emerald-300 text-center space-y-3 animate-fadeIn">
                <div className="w-12 h-12 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center mx-auto">
                  <CheckCircle2 className="w-7 h-7" />
                </div>
                <h4 className="font-serif font-bold text-xl text-emerald-900">
                  Enquiry Received with Gratitude!
                </h4>
                <p className="text-xs sm:text-sm text-emerald-700 max-w-md mx-auto">
                  Thank you for connecting with MELORA. Our customer concierge will review your enquiry and respond to you promptly.
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4 text-left">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="text-xs font-semibold text-cocoa-700 block mb-1">Your Full Name *</label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. Aarti Sharma"
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      className="w-full px-3.5 py-2.5 text-xs sm:text-sm rounded-xl border border-caramel-300 focus:outline-none focus:border-gold-500 bg-ivory-50 text-cocoa-700"
                    />
                  </div>
                  <div>
                    <label className="text-xs font-semibold text-cocoa-700 block mb-1">Phone / WhatsApp *</label>
                    <input
                      type="tel"
                      required
                      placeholder="+91 98765 XXXXX"
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      className="w-full px-3.5 py-2.5 text-xs sm:text-sm rounded-xl border border-caramel-300 focus:outline-none focus:border-gold-500 bg-ivory-50 text-cocoa-700"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="text-xs font-semibold text-cocoa-700 block mb-1">Email Address *</label>
                    <input
                      type="email"
                      required
                      placeholder="you@domain.com"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      className="w-full px-3.5 py-2.5 text-xs sm:text-sm rounded-xl border border-caramel-300 focus:outline-none focus:border-gold-500 bg-ivory-50 text-cocoa-700"
                    />
                  </div>
                  <div>
                    <label className="text-xs font-semibold text-cocoa-700 block mb-1">City / Delivery State</label>
                    <input
                      type="text"
                      placeholder="e.g. Gurugram, Delhi NCR, Mumbai"
                      value={formData.city}
                      onChange={(e) => setFormData({ ...formData, city: e.target.value })}
                      className="w-full px-3.5 py-2.5 text-xs sm:text-sm rounded-xl border border-caramel-300 focus:outline-none focus:border-gold-500 bg-ivory-50 text-cocoa-700"
                    />
                  </div>
                </div>

                <div>
                  <label className="text-xs font-semibold text-cocoa-700 block mb-1">Subject</label>
                  <input
                    type="text"
                    required
                    value={formData.subject}
                    onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                    className="w-full px-3.5 py-2.5 text-xs sm:text-sm rounded-xl border border-caramel-300 focus:outline-none focus:border-gold-500 bg-ivory-50 text-cocoa-700"
                  />
                </div>

                <div>
                  <label className="text-xs font-semibold text-cocoa-700 block mb-1">Your Message / Requirements *</label>
                  <textarea
                    rows={4}
                    required
                    placeholder="Tell us about your event, preferred flavors, estimated number of boxes, or custom branding wishes..."
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    className="w-full px-3.5 py-2.5 text-xs sm:text-sm rounded-xl border border-caramel-300 focus:outline-none focus:border-gold-500 bg-ivory-50 text-cocoa-700 resize-none"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full py-3.5 rounded-xl bg-cocoa-700 hover:bg-cocoa-800 text-gold-300 font-bold text-sm tracking-wide shadow-md transition-all flex items-center justify-center gap-2"
                >
                  <Send className="w-4 h-4" />
                  <span>Submit Message to MELORA</span>
                </button>
              </form>
            )}

          </div>

        </div>

      </div>
    </section>
  );
}
