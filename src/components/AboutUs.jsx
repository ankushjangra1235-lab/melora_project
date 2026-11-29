import React from 'react';
import { Sparkles, Target, Compass, Heart, Award, CheckCircle } from 'lucide-react';

export default function AboutUs() {
  return (
    <section id="about" className="py-24 bg-ivory-50 relative overflow-hidden">
      
      {/* Decorative Warm Accents */}
      <div className="absolute top-0 right-1/4 w-96 h-96 rounded-full bg-caramel-300/20 blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 left-10 w-80 h-80 rounded-full bg-gold-400/10 blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Top Story Section */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center mb-20">
          
          {/* Story Imagery with Rich Textures */}
          <div className="lg:col-span-5 relative">
            <div className="relative mx-auto max-w-md lg:max-w-none">
              
              <div className="rounded-3xl overflow-hidden shadow-2xl border-2 border-caramel-300/60 aspect-[4/5]">
                <img
                  src="https://images.unsplash.com/photo-1511381939415-e44015466834?auto=format&fit=crop&w=1000&q=80"
                  alt="Melora Chocolate Story Craftsmanship"
                  className="w-full h-full object-cover filter saturate-110 hover:scale-105 transition-transform duration-700"
                />
              </div>

              {/* Floating Quote Card */}
              <div className="absolute -bottom-6 -right-4 sm:-right-6 bg-cocoa-800 text-ivory-100 p-5 rounded-2xl shadow-xl max-w-xs border border-gold-500/40">
                <Heart className="w-5 h-5 text-gold-400 mb-2 fill-gold-400/20" />
                <p className="font-serif italic text-xs sm:text-sm text-caramel-100">
                  "We believe that the smallest moments deserve the sweetest celebrations."
                </p>
                <span className="text-[10px] text-gold-400 block mt-2 font-mono uppercase tracking-wider">
                  — The MELORA Philosophy
                </span>
              </div>

            </div>
          </div>

          {/* Story Text */}
          <div className="lg:col-span-7 space-y-6 text-left">
            <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-cocoa-700/10 border border-cocoa-700/20 text-cocoa-700 text-xs font-semibold uppercase tracking-wider">
              <Sparkles className="w-3.5 h-3.5 text-gold-600" />
              <span>About Us</span>
            </div>

            <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold text-cocoa-700 leading-tight">
              The Story Behind <span className="gold-text-gradient">MELORA</span>
            </h2>

            <p className="text-base sm:text-lg text-cocoa-600 font-light leading-relaxed">
              MELORA was born from a simple idea: chocolate should be more than just a sweet treat; 
              <strong className="font-semibold text-cocoa-700"> it should be an experience</strong>.
            </p>

            <p className="text-sm sm:text-base text-cocoa-600/90 leading-relaxed">
              Inspired by creativity, passion and the love of beautiful flavours, MELORA aims to transform quality chocolate ingredients into delicious and visually appealing creations. From elegant designer chocolates to rich dry-fruit combinations and thoughtfully curated gift boxes, every product reflects our dedication to taste, presentation and quality.
            </p>

            {/* Haryana Workshop Callout */}
            <div className="p-4 rounded-2xl bg-white border border-caramel-300 shadow-sm flex items-center gap-4">
              <div className="w-12 h-12 rounded-xl bg-gold-500/15 border border-gold-500/30 flex items-center justify-center text-gold-600 shrink-0 font-serif font-bold text-xl">
                🇮🇳
              </div>
              <div>
                <h4 className="font-serif font-bold text-sm text-cocoa-700">Born in Haryana, Designed for India</h4>
                <p className="text-xs text-cocoa-500 mt-0.5">
                  Handcrafted with European tempering methods combined with beloved Indian flavor notes: Kashmiri saffron, roasted nuts, and pure cocoa butter.
                </p>
              </div>
            </div>

          </div>

        </div>

        {/* Mission and Vision Dual Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          
          {/* Mission Card */}
          <div className="bg-gradient-to-br from-cocoa-800 to-cocoa-900 rounded-3xl p-8 sm:p-10 text-ivory-100 border border-gold-500/30 shadow-xl relative overflow-hidden group hover:border-gold-400 transition-all">
            <div className="absolute top-0 right-0 p-8 opacity-10 group-hover:opacity-20 transition-opacity">
              <Target className="w-28 h-28 text-gold-400" />
            </div>
            <div className="w-12 h-12 rounded-2xl bg-gold-500/20 border border-gold-500/40 flex items-center justify-center text-gold-400 mb-6">
              <Target className="w-6 h-6" />
            </div>
            <span className="text-xs uppercase tracking-[0.2em] text-gold-400 font-bold block mb-2">
              Our Mission
            </span>
            <h3 className="font-serif text-2xl sm:text-3xl font-bold text-ivory-100 mb-4">
              Joy in Everyday Moments
            </h3>
            <p className="text-caramel-200/90 leading-relaxed text-sm sm:text-base font-light">
              To create premium, innovative and beautifully crafted chocolates that bring joy to everyday moments and make special occasions unforgettable.
            </p>
          </div>

          {/* Vision Card */}
          <div className="bg-white rounded-3xl p-8 sm:p-10 text-cocoa-700 border border-caramel-300 shadow-xl relative overflow-hidden group hover:border-gold-500 transition-all">
            <div className="absolute top-0 right-0 p-8 opacity-5 group-hover:opacity-10 transition-opacity">
              <Compass className="w-28 h-28 text-cocoa-700" />
            </div>
            <div className="w-12 h-12 rounded-2xl bg-caramel-200 border border-caramel-300 flex items-center justify-center text-cocoa-700 mb-6">
              <Compass className="w-6 h-6" />
            </div>
            <span className="text-xs uppercase tracking-[0.2em] text-gold-600 font-bold block mb-2">
              Our Vision
            </span>
            <h3 className="font-serif text-2xl sm:text-3xl font-bold text-cocoa-700 mb-4">
              A Recognised Indian Brand
            </h3>
            <p className="text-cocoa-600 leading-relaxed text-sm sm:text-base font-light">
              To establish MELORA as a recognised Indian chocolate brand through product innovation, quality, creativity and a scalable approach to chocolate manufacturing and gifting.
            </p>
          </div>

        </div>

      </div>
    </section>
  );
}
