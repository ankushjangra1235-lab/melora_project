import React, { useState } from 'react';
import { ShieldCheck, Snowflake, HeartHandshake, Sparkles, AlertCircle, CheckCircle2, ArrowRight } from 'lucide-react';

export default function ProblemSolution({ onBuildCustomBox }) {
  const [activeTab, setActiveTab] = useState(0);

  const problems = [
    {
      id: 'melt',
      title: 'The "Melting in Transit" Problem',
      tag: 'Shipping Innovation',
      icon: Snowflake,
      painPoint: 'Ordering chocolates online in India often ends in heartbreak — arriving as a shapeless, melted brown pool after sitting in hot delivery vans.',
      solutionTitle: 'MELORA Zero-Melt Thermal Cold-Chain Shield',
      solutionDesc: 'Every MELORA box is shipped in specialized multi-layer thermal foil insulation with non-toxic, food-grade ice gel canisters. If your chocolates arrive melted, we replace them unconditionally on the same day.',
      features: ['Food-grade sub-zero gel canisters', 'Aviation-grade thermal bubble shields', 'Zero-melt 100% guarantee across India'],
      image: 'https://images.unsplash.com/photo-1548741487-18d16a1a083c?auto=format&fit=crop&w=700&q=80',
    },
    {
      id: 'fake-cocoa',
      title: 'The "Cheap Palm Oil & Wax" Trap',
      tag: 'Ingredient Integrity',
      icon: ShieldCheck,
      painPoint: 'Commercial chocolates in stores are mostly "compound chocolate" made with cheap hydrogenated palm vegetable fat. They leave a greasy, waxy coating in your mouth instead of melting smoothly.',
      solutionTitle: '100% Pure Cocoa Butter & Couverture Grade',
      solutionDesc: 'We strictly ban palm oil, artificial vegetable fats, and chemical fillers. MELORA is pure couverture chocolate that melts at exactly 34°C (human body temperature) for that signature velvety melt.',
      features: ['0% Hydrogenated Vegetable Oils', 'Stone-ground single-estate cocoa beans', '100% Eggless & vegetarian recipes'],
      image: 'https://images.unsplash.com/photo-1606313564200-e75d5e30476c?auto=format&fit=crop&w=700&q=80',
    },
    {
      id: 'impersonal-gifting',
      title: 'The "Generic & Boring Gifts" Dilemma',
      tag: 'Bespoke Experience',
      icon: HeartHandshake,
      painPoint: 'Festive and birthday gifts have become predictable. Generic supermarket boxes feel thoughtless, and recipients often throw away half the flavors they dislike.',
      solutionTitle: 'Interactive Custom Box & Monogrammed Plaque',
      solutionDesc: 'With our interactive builder, you curate the exact piece-by-piece assortment, pick designer satin ribbons, and add custom engraved initials or a wax-sealed gold greeting card.',
      features: ['Pick every single truffle manually', 'Monogram initials & celebration dates', 'Reusable keepsake velvet & rigid magnetic boxes'],
      image: 'https://images.unsplash.com/photo-1549007994-cb92caebd54b?auto=format&fit=crop&w=700&q=80',
    },
    {
      id: 'opaque-quality',
      title: 'The "Unclear Allergens & Shelf-Life" Concern',
      tag: 'Quality & Safety',
      icon: AlertCircle,
      painPoint: 'Many local artisan chocolates lack clear nutritional facts, have unverified hygiene conditions, or hide allergen warnings, leaving consumers anxious.',
      solutionTitle: 'Transparent Food Standards & FSSAI Readiness',
      solutionDesc: 'MELORA adheres to standardized temperature-regulated sanitary preparation, verified ingredient disclosures, clear nut/dairy allergen labelling, and batch-stamped freshness.',
      features: ['Batch-level allergen transparency', 'Clean-room hygienic preparation', 'Standardized humidity & temperature vaults'],
      image: 'https://images.unsplash.com/photo-1582293041079-7814c2f12063?auto=format&fit=crop&w=700&q=80',
    },
  ];

  return (
    <section className="py-20 bg-ivory-200 border-y border-caramel-300/40 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-14">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-cocoa-700/10 border border-cocoa-700/20 text-cocoa-700 text-xs font-semibold uppercase tracking-wider mb-3">
            <Sparkles className="w-3.5 h-3.5 text-gold-600" />
            <span>The Problems We Solve For You</span>
          </div>
          <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold text-cocoa-700">
            Why MELORA Isn't Just Another Chocolate.
          </h2>
          <p className="mt-4 text-base sm:text-lg text-cocoa-600/80 font-light leading-relaxed">
            We examined the biggest frustrations chocolate lovers and gift givers face in India — from transit melts to waxy palm oils — and engineered thoughtful solutions for each.
          </p>
        </div>

        {/* Interactive Selector Tabs */}
        <div className="flex flex-wrap justify-center gap-2 sm:gap-3 mb-10">
          {problems.map((item, idx) => {
            const Icon = item.icon;
            const isSelected = activeTab === idx;
            return (
              <button
                key={item.id}
                onClick={() => setActiveTab(idx)}
                className={`flex items-center gap-2 px-4 sm:px-5 py-3 rounded-full text-xs sm:text-sm font-semibold transition-all duration-300 ${
                  isSelected
                    ? 'bg-cocoa-700 text-gold-300 shadow-lg shadow-cocoa-700/20 scale-105'
                    : 'bg-white/80 hover:bg-white text-cocoa-600 border border-caramel-300'
                }`}
              >
                <Icon className={`w-4 h-4 ${isSelected ? 'text-gold-400' : 'text-cocoa-500'}`} />
                <span>{item.title}</span>
              </button>
            );
          })}
        </div>

        {/* Active Problem-Solution Card */}
        <div className="bg-white rounded-3xl p-6 sm:p-10 shadow-xl border border-caramel-300/60 transition-all duration-500">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
            
            {/* Visual Image */}
            <div className="lg:col-span-5 relative order-2 lg:order-1">
              <div className="relative rounded-2xl overflow-hidden aspect-[4/3] shadow-md border border-caramel-300">
                <img
                  src={problems[activeTab].image}
                  alt={problems[activeTab].solutionTitle}
                  className="w-full h-full object-cover object-center filter saturate-105"
                />
                <div className="absolute top-3 left-3 bg-cocoa-800/90 backdrop-blur-sm text-gold-300 text-xs px-3 py-1 rounded-full border border-gold-500/30 font-medium">
                  {problems[activeTab].tag}
                </div>
              </div>
            </div>

            {/* Problem vs Solution Content */}
            <div className="lg:col-span-7 space-y-6 order-1 lg:order-2 text-left">
              
              {/* Problem Statement */}
              <div className="p-4 rounded-2xl bg-ruby-50 border border-ruby-200">
                <div className="flex items-start gap-3">
                  <div className="w-7 h-7 rounded-full bg-ruby-100 flex items-center justify-center shrink-0 text-ruby-600 font-bold text-xs mt-0.5">
                    ✕
                  </div>
                  <div>
                    <h4 className="text-xs uppercase tracking-wider font-bold text-ruby-700">The Common Pain Point</h4>
                    <p className="text-sm text-ruby-900 mt-1 leading-relaxed">
                      {problems[activeTab].painPoint}
                    </p>
                  </div>
                </div>
              </div>

              {/* MELORA's Solution */}
              <div className="p-5 rounded-2xl bg-cocoa-700 text-ivory-100 border border-gold-500/30 shadow-md">
                <div className="flex items-start gap-3">
                  <div className="w-7 h-7 rounded-full bg-gold-500/20 flex items-center justify-center shrink-0 text-gold-400 mt-0.5">
                    <CheckCircle2 className="w-5 h-5" />
                  </div>
                  <div>
                    <span className="text-xs uppercase tracking-wider text-gold-400 font-semibold block">MELORA Solution</span>
                    <h3 className="font-serif text-xl sm:text-2xl font-bold text-ivory-100 mt-1">
                      {problems[activeTab].solutionTitle}
                    </h3>
                    <p className="text-sm text-caramel-200/90 mt-2 leading-relaxed">
                      {problems[activeTab].solutionDesc}
                    </p>

                    {/* Features checklist */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 mt-4 pt-3 border-t border-gold-500/20">
                      {problems[activeTab].features.map((feature, i) => (
                        <div key={i} className="flex items-center gap-2 text-xs text-caramel-100 font-medium">
                          <span className="w-1.5 h-1.5 rounded-full bg-gold-400" />
                          <span>{feature}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>

              {/* Action trigger */}
              <div className="pt-1 flex items-center justify-between flex-wrap gap-4">
                <p className="text-xs text-cocoa-600 italic">
                  Crafted fresh in Haryana with food-safety standards.
                </p>
                <button
                  onClick={onBuildCustomBox}
                  className="inline-flex items-center gap-2 text-xs sm:text-sm font-bold text-cocoa-700 hover:text-gold-600 transition-colors group"
                >
                  <span>Design your custom solution box</span>
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </button>
              </div>

            </div>

          </div>
        </div>

      </div>
    </section>
  );
}
