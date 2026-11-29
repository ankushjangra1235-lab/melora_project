import React from 'react';
import { Sparkles, ArrowRight, Gift, ShieldCheck, Heart, Award } from 'lucide-react';

export default function Hero({ onExplore, onShopNow, onDiscover, onBuildCustomBox }) {
  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-cocoa-800 via-cocoa-700 to-cocoa-800 text-ivory-100 pt-12 pb-20 lg:py-24">
      {/* Background Decorative Accents */}
      <div className="absolute top-0 right-0 -mr-20 -mt-20 w-96 h-96 rounded-full bg-gold-500/10 blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 left-0 -ml-20 -mb-20 w-96 h-96 rounded-full bg-caramel-400/10 blur-3xl pointer-events-none" />
      
      {/* Subtle Pattern Grid */}
      <div className="absolute inset-0 opacity-5 bg-[radial-gradient(#C4A15A_1px,transparent_1px)] [background-size:24px_24px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          
          {/* Left Column: Hero Content */}
          <div className="lg:col-span-7 space-y-6 text-center lg:text-left">
            
            {/* Tagline Badge */}
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-gold-500/15 border border-gold-500/30 text-gold-300 text-xs sm:text-sm font-medium tracking-wide">
              <Sparkles className="w-4 h-4 text-gold-400" />
              <span>PREMIUM CHOCOLATES · BEAUTIFUL EXPERIENCES</span>
            </div>

            {/* Main Headline */}
            <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-ivory-100 leading-[1.15]">
              A Little Sweetness. <br />
              <span className="gold-text-gradient italic font-normal">A Lot of Love.</span>
            </h1>

            {/* Sub-headline & Description */}
            <p className="text-base sm:text-lg text-caramel-200/90 leading-relaxed max-w-2xl font-light">
              Welcome to <strong className="font-semibold text-ivory-100">MELORA</strong>, where ordinary chocolate becomes an extraordinary experience. 
              Discover beautifully crafted designer chocolates, indulgent dry-fruit creations, rich chocolate bars and personalised gifting collections.
            </p>

            {/* Our Promise Callout */}
            <div className="p-4 rounded-xl bg-cocoa-900/60 border border-gold-500/30 backdrop-blur-sm max-w-xl">
              <div className="flex items-start gap-3">
                <Heart className="w-5 h-5 text-gold-400 shrink-0 mt-0.5 fill-gold-400/20" />
                <p className="text-sm text-caramel-100 italic">
                  <span className="font-serif font-semibold text-gold-300 not-italic">Our Promise: </span>
                  "Every bite is made to create a little happiness — where every chocolate tells a story of taste, creativity and happiness."
                </p>
              </div>
            </div>

            {/* Website Buttons requested in prompt */}
            <div className="pt-2 flex flex-wrap items-center justify-center lg:justify-start gap-4">
              <button
                onClick={onExplore}
                className="px-6 py-3.5 rounded-full gold-gradient text-cocoa-900 font-bold text-sm sm:text-base tracking-wide hover:shadow-lg hover:shadow-gold-500/30 transition-all duration-300 hover:scale-[1.02] flex items-center gap-2 group"
              >
                <span>Explore Our Chocolates</span>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </button>

              <button
                onClick={onShopNow}
                className="px-6 py-3.5 rounded-full bg-cocoa-900 hover:bg-cocoa-800 text-ivory-100 border border-gold-500/40 font-semibold text-sm sm:text-base tracking-wide hover:border-gold-400 transition-all duration-300"
              >
                Shop Now
              </button>

              <button
                onClick={onDiscover}
                className="px-5 py-3.5 rounded-full text-caramel-300 hover:text-gold-300 text-sm sm:text-base font-medium transition-colors hover:underline underline-offset-4"
              >
                Discover MELORA →
              </button>
            </div>

            {/* Interactive Custom Gifting Pill CTA */}
            <div className="pt-2">
              <button
                onClick={onBuildCustomBox}
                className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-ruby-600/20 border border-ruby-500/40 text-ruby-200 hover:bg-ruby-600/30 text-xs sm:text-sm font-semibold transition-all hover:scale-[1.01]"
              >
                <Gift className="w-4 h-4 text-gold-400" />
                <span>Need a memorable gift? <strong>Click to Build Your Custom Box in 4 Steps</strong></span>
              </button>
            </div>

            {/* Trust Badges */}
            <div className="grid grid-cols-3 gap-3 pt-4 border-t border-gold-500/20 max-w-lg mx-auto lg:mx-0">
              <div className="text-center lg:text-left">
                <span className="block font-serif text-lg sm:text-xl font-bold text-gold-300">100%</span>
                <span className="text-[11px] text-caramel-300 leading-tight block">Pure Cocoa Butter (No Palm Oil)</span>
              </div>
              <div className="text-center lg:text-left border-x border-gold-500/20 px-2">
                <span className="block font-serif text-lg sm:text-xl font-bold text-gold-300">Zero Melt</span>
                <span className="text-[11px] text-caramel-300 leading-tight block">Thermal Cold-Chain Transit</span>
              </div>
              <div className="text-center lg:text-left">
                <span className="block font-serif text-lg sm:text-xl font-bold text-gold-300">Eggless</span>
                <span className="text-[11px] text-caramel-300 leading-tight block">Pure Vegetarian Artisanship</span>
              </div>
            </div>

          </div>

          {/* Right Column: Dynamic Interactive Chocolate Visuals */}
          <div className="lg:col-span-5 relative">
            <div className="relative mx-auto max-w-md lg:max-w-none">
              
              {/* Main Visual Card with Gold Rim */}
              <div className="relative rounded-3xl overflow-hidden p-2 gold-gradient shadow-2xl shadow-cocoa-900/60 transform lg:rotate-1 hover:rotate-0 transition-transform duration-500">
                <div className="relative rounded-[22px] overflow-hidden bg-cocoa-900 aspect-[4/5] sm:aspect-square lg:aspect-[4/5]">
                  <img
                    src="https://images.unsplash.com/photo-1549007994-cb92caebd54b?auto=format&fit=crop&w=1000&q=85"
                    alt="MELORA Royal Artisanal Chocolates with Gold Dust"
                    className="w-full h-full object-cover object-center filter saturate-110 brightness-95 hover:scale-105 transition-transform duration-700"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-cocoa-900 via-transparent to-transparent opacity-80" />

                  {/* Floating Chocolate Detail Overlay */}
                  <div className="absolute bottom-4 left-4 right-4 p-4 rounded-xl bg-cocoa-900/85 backdrop-blur-md border border-gold-500/30 text-left">
                    <div className="flex items-center justify-between">
                      <span className="text-[11px] uppercase tracking-wider text-gold-400 font-semibold">Featured Creation</span>
                      <span className="text-xs bg-gold-500/20 text-gold-300 px-2 py-0.5 rounded-full font-medium">Bestseller</span>
                    </div>
                    <p className="font-serif font-bold text-base text-ivory-100 mt-0.5">Royal Gold-Flecked Ruby Gem</p>
                    <p className="text-xs text-caramel-300 mt-1 line-clamp-1">Wild raspberry-infused ganache with genuine 24K edible gold</p>
                  </div>
                </div>
              </div>

              {/* Floating Floating Badges */}
              <div className="absolute -top-4 -left-4 sm:-left-6 bg-cocoa-900/90 border border-gold-500/40 rounded-2xl p-3 shadow-xl backdrop-blur-md animate-float-slow hidden sm:flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-gold-500/20 flex items-center justify-center text-gold-400">
                  <Award className="w-5 h-5" />
                </div>
                <div>
                  <p className="text-[11px] text-caramel-300">Couverture Grade</p>
                  <p className="font-serif font-bold text-sm text-gold-300">Single Estate Cacao</p>
                </div>
              </div>

              <div className="absolute -bottom-4 -right-4 sm:-right-6 bg-cocoa-900/90 border border-gold-500/40 rounded-2xl p-3 shadow-xl backdrop-blur-md animate-pulse-subtle hidden sm:flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-ruby-600/30 flex items-center justify-center text-ruby-300">
                  <Gift className="w-5 h-5" />
                </div>
                <div>
                  <p className="text-[11px] text-caramel-300">Bespoke Touch</p>
                  <p className="font-serif font-bold text-sm text-ivory-100">Personalised Gifting</p>
                </div>
              </div>

            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
