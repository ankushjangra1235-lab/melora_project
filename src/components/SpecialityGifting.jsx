import React, { useState } from 'react';
import { Gift, Calendar, Heart, Building2, Sparkles, PartyPopper, Check, ArrowRight, MessageSquare } from 'lucide-react';

export default function SpecialityGifting({ onBuildCustomBox, onOpenContactWithSubject }) {
  const [bulkQuantity, setBulkQuantity] = useState(50);
  const [selectedEventType, setSelectedEventType] = useState('corporate');

  const giftingOptions = [
    {
      title: 'Birthday & Anniversary Boxes',
      desc: 'Elegant keepsake rigid magnetic boxes with personalised date stamps and celebratory chocolate greetings.',
      icon: Heart,
      tag: 'Personal Milestone',
      image: 'https://images.unsplash.com/photo-1549007994-cb92caebd54b?auto=format&fit=crop&w=600&q=80',
    },
    {
      title: 'Wedding & Engagement Favours',
      desc: 'Custom-moulded couple initials, matching wedding palette ribbons, and royal Indian saffron truffles for guests.',
      icon: PartyPopper,
      tag: 'Royal Celebrations',
      image: 'https://images.unsplash.com/photo-1526081347589-7fa3cb41b4b2?auto=format&fit=crop&w=600&q=80',
    },
    {
      title: 'Corporate Gifting Collections',
      desc: 'Co-branded corporate luxury sleeves, executive desk boxes, client appreciation hampers, and festive staff tokens.',
      icon: Building2,
      tag: 'Executive Tier',
      image: 'https://images.unsplash.com/photo-1548741487-18d16a1a083c?auto=format&fit=crop&w=600&q=80',
    },
    {
      title: 'Festival Special Hampers',
      desc: 'Opulent Diwali, New Year, and Rakhi hampers brimming with dry-fruit rochers, gold truffles, and artisanal bars.',
      icon: Sparkles,
      tag: 'Festive Grandeur',
      image: 'https://images.unsplash.com/photo-1582293041079-7814c2f12063?auto=format&fit=crop&w=600&q=80',
    },
    {
      title: 'Personalised Chocolate Boxes',
      desc: 'Laser-engraved names, milestone plaques, and custom flavor assortments tailored precisely to their taste.',
      icon: Gift,
      tag: '1-on-1 Bespoke',
      image: 'https://images.unsplash.com/photo-1579712267685-42da80f60aa4?auto=format&fit=crop&w=600&q=80',
    },
    {
      title: 'Event & Celebration Return Gifts',
      desc: 'Charming 4-piece and 6-piece return favor boxes designed to thank your guests with unforgettable sweetness.',
      icon: Calendar,
      tag: 'Cherished Memories',
      image: 'https://images.unsplash.com/photo-1606313564200-e75d5e30476c?auto=format&fit=crop&w=600&q=80',
    },
  ];

  // Bulk calculator logic
  const baseBoxPrice = 799; // Standard 9-piece box
  let discountRate = 0.10;
  if (bulkQuantity >= 100) discountRate = 0.20;
  else if (bulkQuantity >= 50) discountRate = 0.15;

  const discountedBoxPrice = Math.round(baseBoxPrice * (1 - discountRate));
  const totalEstimatedCost = discountedBoxPrice * bulkQuantity;
  const savings = (baseBoxPrice * bulkQuantity) - totalEstimatedCost;

  return (
    <section id="gifting" className="py-24 bg-cocoa-900 text-ivory-100 relative overflow-hidden">
      
      {/* Background Accent Gradients */}
      <div className="absolute top-0 right-0 w-96 h-96 rounded-full bg-gold-500/10 blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-96 h-96 rounded-full bg-ruby-600/10 blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-gold-500/15 border border-gold-500/30 text-gold-300 text-xs font-semibold uppercase tracking-wider mb-3">
            <Gift className="w-3.5 h-3.5 text-gold-400" />
            <span>Our Speciality – Chocolate Gifting</span>
          </div>
          <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold text-ivory-100">
            Make Every Celebration Sweeter.
          </h2>
          <p className="mt-4 text-base sm:text-lg text-caramel-200/90 font-light leading-relaxed">
            Some moments deserve more than an ordinary gift. With MELORA, turn your celebrations into beautiful memories with thoughtfully designed chocolate collections.
          </p>
        </div>

        {/* 6 Gifting Options Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8 mb-16">
          {giftingOptions.map((opt, idx) => {
            const Icon = opt.icon;
            return (
              <div
                key={idx}
                className="bg-cocoa-800/80 rounded-3xl overflow-hidden border border-gold-500/25 hover:border-gold-400/70 transition-all duration-300 flex flex-col justify-between group hover:-translate-y-1"
              >
                <div className="relative aspect-[16/10] overflow-hidden bg-cocoa-950">
                  <img
                    src={opt.image}
                    alt={opt.title}
                    className="w-full h-full object-cover filter saturate-105 group-hover:scale-105 transition-transform duration-500"
                    loading="lazy"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-cocoa-900 via-transparent to-transparent opacity-80" />
                  <span className="absolute top-3 left-3 bg-cocoa-900/90 backdrop-blur-sm text-gold-300 text-[10px] font-bold px-2.5 py-1 rounded-full border border-gold-500/30 uppercase tracking-wider">
                    {opt.tag}
                  </span>
                </div>

                <div className="p-6 flex-1 flex flex-col justify-between">
                  <div>
                    <div className="flex items-center gap-2 text-gold-400 mb-2">
                      <Icon className="w-4 h-4" />
                      <span className="text-xs uppercase tracking-wider font-semibold">MELORA Gifting</span>
                    </div>
                    <h3 className="font-serif font-bold text-xl text-ivory-100 group-hover:text-gold-300 transition-colors">
                      {opt.title}
                    </h3>
                    <p className="text-xs sm:text-sm text-caramel-300 mt-2 leading-relaxed">
                      {opt.desc}
                    </p>
                  </div>

                  <div className="pt-4 mt-4 border-t border-gold-500/20">
                    <button
                      onClick={onBuildCustomBox}
                      className="text-xs font-bold text-gold-400 hover:text-gold-300 flex items-center gap-1 group-hover:gap-2 transition-all"
                    >
                      <span>Customize for this occasion</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Central Call-to-Action Bar */}
        <div className="p-8 sm:p-12 rounded-3xl gold-gradient text-cocoa-900 shadow-2xl mb-16 text-center sm:text-left flex flex-col sm:flex-row items-center justify-between gap-6">
          <div className="space-y-2 max-w-xl">
            <span className="text-xs font-extrabold uppercase tracking-widest text-cocoa-800">
              Personalized Touch
            </span>
            <h3 className="font-serif text-2xl sm:text-3xl font-bold text-cocoa-900">
              Ready to Design an Unforgettable Gift?
            </h3>
            <p className="text-sm text-cocoa-800 font-medium">
              Pick individual truffles, box size, satin ribbons, and your personalized greeting in our interactive studio.
            </p>
          </div>

          <button
            onClick={onBuildCustomBox}
            className="px-8 py-4 rounded-full bg-cocoa-900 text-ivory-100 hover:bg-cocoa-800 font-bold text-sm sm:text-base tracking-wide shadow-xl hover:shadow-2xl hover:scale-105 transition-all shrink-0 flex items-center gap-2"
          >
            <Gift className="w-5 h-5 text-gold-400" />
            <span>Create Your Custom Gift Box</span>
          </button>
        </div>

        {/* Interactive Bulk & Corporate Gifting Estimator */}
        <div className="bg-cocoa-800/90 rounded-3xl p-6 sm:p-10 border border-gold-500/30 shadow-xl">
          <div className="text-center max-w-2xl mx-auto mb-8">
            <span className="text-xs uppercase font-bold text-gold-400 tracking-wider">Corporate & Event Planners</span>
            <h3 className="font-serif text-2xl sm:text-3xl font-bold text-ivory-100 mt-1">
              Bulk Gifting Cost & Discount Estimator
            </h3>
            <p className="text-xs sm:text-sm text-caramel-300 mt-2">
              Accepting bulk enquiries for weddings, corporate gifting, festivals, and special events across India.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            
            {/* Slider controls */}
            <div className="lg:col-span-7 space-y-6">
              <div>
                <div className="flex justify-between text-xs sm:text-sm font-semibold mb-2">
                  <span className="text-caramel-200">Select Order Volume:</span>
                  <span className="text-gold-400 font-bold text-base">{bulkQuantity} Luxury Boxes</span>
                </div>
                <input
                  type="range"
                  min="20"
                  max="500"
                  step="10"
                  value={bulkQuantity}
                  onChange={(e) => setBulkQuantity(Number(e.target.value))}
                  className="w-full accent-gold-500 cursor-pointer h-2 bg-cocoa-950 rounded-lg"
                />
                <div className="flex justify-between text-[11px] text-caramel-400 mt-1">
                  <span>20 boxes</span>
                  <span>100 boxes (20% OFF)</span>
                  <span>500+ boxes (Custom Quote)</span>
                </div>
              </div>

              {/* Event Type Selector */}
              <div>
                <span className="text-xs font-semibold text-caramel-200 block mb-2">Gifting Event Type:</span>
                <div className="grid grid-cols-3 gap-2">
                  {[
                    { id: 'corporate', label: '🏢 Corporate Gifts' },
                    { id: 'wedding', label: '💍 Wedding Favours' },
                    { id: 'festival', label: '🪔 Festival Hamper' },
                  ].map(btn => (
                    <button
                      key={btn.id}
                      onClick={() => setSelectedEventType(btn.id)}
                      className={`text-xs py-2 px-2 rounded-xl font-medium border text-center transition-colors ${
                        selectedEventType === btn.id
                          ? 'bg-gold-500/20 border-gold-400 text-gold-300'
                          : 'bg-cocoa-900 border-gold-500/20 text-caramel-300 hover:bg-cocoa-800'
                      }`}
                    >
                      {btn.label}
                    </button>
                  ))}
                </div>
              </div>

              {/* Inclusions */}
              <div className="space-y-1.5 text-xs text-caramel-300 pt-2 border-t border-gold-500/20">
                <div className="flex items-center gap-2">
                  <Check className="w-3.5 h-3.5 text-gold-400" />
                  <span>Free co-branded logo sleeves on orders above 50 boxes</span>
                </div>
                <div className="flex items-center gap-2">
                  <Check className="w-3.5 h-3.5 text-gold-400" />
                  <span>Pan-India cold-chain insulated dispatch directly to individual recipient addresses</span>
                </div>
                <div className="flex items-center gap-2">
                  <Check className="w-3.5 h-3.5 text-gold-400" />
                  <span>Complimentary tasting sample kit dispatched to your office/home</span>
                </div>
              </div>
            </div>

            {/* Price Preview Card */}
            <div className="lg:col-span-5 bg-cocoa-950 rounded-2xl p-6 border border-gold-500/40 text-center space-y-4">
              <span className="text-[10px] text-gold-400 font-mono uppercase tracking-wider block">Estimated Investment</span>
              <div>
                <span className="text-3xl sm:text-4xl font-serif font-bold text-gold-300">₹{totalEstimatedCost.toLocaleString('en-IN')}</span>
                <span className="text-xs text-caramel-400 block mt-1">(₹{discountedBoxPrice} per box · {Math.round(discountRate * 100)}% Volume Discount)</span>
              </div>

              <div className="p-2.5 rounded-xl bg-emerald-950/40 border border-emerald-500/30 text-emerald-300 text-xs">
                You save ₹{savings.toLocaleString('en-IN')} with bulk tier pricing!
              </div>

              <button
                onClick={() => onOpenContactWithSubject(`Bulk Enquiry: ${bulkQuantity} Boxes for ${selectedEventType}`)}
                className="w-full py-3 rounded-xl gold-gradient text-cocoa-900 font-bold text-xs sm:text-sm tracking-wide shadow hover:scale-[1.02] transition-transform flex items-center justify-center gap-2"
              >
                <MessageSquare className="w-4 h-4" />
                <span>Request Official Quote & Free Tasting Kit</span>
              </button>
            </div>

          </div>
        </div>

      </div>
    </section>
  );
}
