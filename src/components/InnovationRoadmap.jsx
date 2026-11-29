import React, { useState } from 'react';
import { Rocket, Sparkles, Leaf, Cpu, Building2, Apple, CheckCircle2, TrendingUp, Compass } from 'lucide-react';

export default function InnovationRoadmap() {
  const [activeStage, setActiveStage] = useState(0);

  const roadmapItems = [
    {
      title: 'Innovative Designer Collections',
      timeline: 'Phase 1 · In Active Development',
      icon: Sparkles,
      desc: 'Developing geometric 3D faceted moulds, dual-origin marbling, and edible botanical infusions that elevate chocolate to gallery-worthy art pieces.',
      milestones: ['Multi-layered tempered bonbon shells', 'Botanical floral & herbal infusions', 'Micro-batch festival edition releases'],
      status: 'Active Prototyping',
    },
    {
      title: 'New Dry-Fruit & Exotic Flavour Pairings',
      timeline: 'Phase 2 · Flavour Lab Testing',
      icon: Apple,
      desc: 'Exploring unexpected flavor synergies: Mamra almonds paired with Himalayan sea salt, roasted pecan pralines, and Alphonso mango dark ganache.',
      milestones: ['Single-origin nut roasting profiles', 'Indigenous Indian spice pairing matrix', 'Texture optimization for crisp longevity'],
      status: 'Sensory Panel Trials',
    },
    {
      title: 'Carefully Formulated Lower-Sugar Options',
      timeline: 'Phase 3 · Nutrition R&D',
      icon: TrendingUp,
      desc: 'Formulating lower-sugar, high-cacao (80%+) chocolates sweetened gently with natural low-glycemic coconut sugar or monk fruit without chemical sweeteners.',
      milestones: ['Zero artificial sweeteners', 'Natural prebiotic fiber enhancement', 'Clinical sugar claim regulatory validation'],
      status: 'Recipe Formulation',
    },
    {
      title: 'Advanced Precision Moulding & Customisation',
      timeline: 'Phase 4 · Tech Integration',
      icon: Cpu,
      desc: 'Scaling custom engraved monograms, personalized photo-relief moulds, and automated 48-hour customized box assembly lines for events.',
      milestones: ['Digital relief plate engraving', 'Rapid prototype 3D food-grade silicon', 'Online 3D personalized box customizer'],
      status: 'Tooling & R&D',
    },
    {
      title: 'Sustainable Cocoa-Husk Packaging',
      timeline: 'Phase 5 · Eco-Innovation',
      icon: Leaf,
      desc: 'Transitioning into biodegradable boxes made from recycled cacao pod husks and plant-based non-toxic vegetable inks for zero-waste gifting.',
      milestones: ['100% plastic-free thermal insulation', 'Compostable cacao-fiber paper trays', 'FSC-certified rigid outer boxes'],
      status: 'Vendor Feasibility',
    },
    {
      title: 'B2B & Corporate Gifting Distribution',
      timeline: 'Phase 6 · Scale & Expansion',
      icon: Building2,
      desc: 'Building nationwide distribution pipelines, partner enterprise gift portals, hotel chains mini-bar assortments, and luxury airport kiosks.',
      milestones: ['Self-serve corporate bulk ordering portal', 'Enterprise cold-chain logistics SLA', 'Multi-city micro-fulfillment hubs'],
      status: 'Strategic Planning',
    },
  ];

  return (
    <section id="innovation" className="py-24 bg-gradient-to-b from-cocoa-900 via-cocoa-800 to-cocoa-900 text-ivory-100 relative overflow-hidden">
      
      {/* Background Ambience */}
      <div className="absolute top-1/3 left-0 w-96 h-96 rounded-full bg-gold-500/10 blur-3xl pointer-events-none" />
      <div className="absolute bottom-10 right-0 w-96 h-96 rounded-full bg-caramel-400/10 blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-gold-500/15 border border-gold-500/30 text-gold-300 text-xs font-semibold uppercase tracking-wider mb-3">
            <Rocket className="w-3.5 h-3.5 text-gold-400" />
            <span>Our Future – Scalable Startup Roadmap</span>
          </div>
          <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold text-ivory-100">
            Beyond Chocolate. <span className="gold-text-gradient">Towards Innovation.</span>
          </h2>
          <p className="mt-4 text-base sm:text-lg text-caramel-200/90 font-light leading-relaxed">
            MELORA aims to explore new opportunities in the chocolate and confectionery industry through creative product development and improved production practices.
          </p>
          <div className="mt-4 inline-block px-4 py-1.5 rounded-full bg-cocoa-950/80 border border-gold-500/20 text-xs text-caramel-300">
            ✨ Note: These are our active startup development goals and innovation pipeline.
          </div>
        </div>

        {/* 6 Roadmap Areas Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8 mb-16">
          {roadmapItems.map((item, idx) => {
            const Icon = item.icon;
            const isHighlighted = activeStage === idx;
            return (
              <div
                key={idx}
                onClick={() => setActiveStage(idx)}
                className={`rounded-3xl p-7 transition-all duration-300 cursor-pointer border flex flex-col justify-between ${
                  isHighlighted
                    ? 'bg-cocoa-800 border-gold-400 shadow-xl shadow-gold-500/10 scale-[1.02]'
                    : 'bg-cocoa-900/70 border-gold-500/20 hover:border-gold-500/40 hover:bg-cocoa-900'
                }`}
              >
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <div className="w-12 h-12 rounded-2xl bg-gold-500/15 text-gold-400 flex items-center justify-center border border-gold-500/30">
                      <Icon className="w-6 h-6" />
                    </div>
                    <span className="text-[10px] font-mono font-semibold px-2.5 py-1 rounded-full bg-cocoa-950 text-gold-300 border border-gold-500/20">
                      {item.status}
                    </span>
                  </div>

                  <span className="text-[11px] text-caramel-300 uppercase tracking-wider font-semibold block mb-1">
                    {item.timeline}
                  </span>

                  <h3 className="font-serif font-bold text-xl text-ivory-100 mb-2.5">
                    {item.title}
                  </h3>

                  <p className="text-xs sm:text-sm text-caramel-300/90 leading-relaxed font-light mb-4">
                    {item.desc}
                  </p>
                </div>

                <div className="space-y-1.5 pt-4 border-t border-gold-500/20">
                  {item.milestones.map((m, mIdx) => (
                    <div key={mIdx} className="flex items-center gap-2 text-xs text-caramel-200">
                      <CheckCircle2 className="w-3.5 h-3.5 text-gold-400 shrink-0" />
                      <span>{m}</span>
                    </div>
                  ))}
                </div>
              </div>
            );
          })}
        </div>

        {/* Startup Vision Banner */}
        <div className="p-8 sm:p-10 rounded-3xl bg-cocoa-950 border border-gold-500/40 text-center max-w-4xl mx-auto shadow-2xl">
          <Compass className="w-8 h-8 text-gold-400 mx-auto mb-3" />
          <h3 className="font-serif text-2xl sm:text-3xl font-bold text-ivory-100">
            Building India's Modern Confectionery Icon
          </h3>
          <p className="mt-3 text-sm sm:text-base text-caramel-300 max-w-2xl mx-auto leading-relaxed">
            "Our goal is to build a brand that combines creativity, quality and business innovation — transforming MELORA into a recognized national chocolate brand with scalable manufacturing and gifting operations."
          </p>
        </div>

      </div>
    </section>
  );
}
