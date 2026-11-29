import React from 'react';
import { Sparkles, CheckCircle2, ShieldCheck, Palette, HeartHandshake, Lightbulb, XCircle } from 'lucide-react';

export default function WhyChooseMelora() {
  const pillars = [
    {
      title: 'Quality Ingredients',
      description: 'Carefully selected ingredients for delightful taste and texture. 100% pure cocoa butter without palm oil or wax substitutes.',
      icon: ShieldCheck,
      badge: 'Pure Couverture',
    },
    {
      title: 'Creative Designs',
      description: 'Unique shapes, artistic moulds, edible gold dust accents, and attractive presentations that look as extraordinary as they taste.',
      icon: Palette,
      badge: 'Visual Artistry',
    },
    {
      title: 'Thoughtful Gifting',
      description: 'Personalised chocolate creations, custom initials, keepsake rigid boxes, and wax-sealed greeting cards for every milestone occasion.',
      icon: HeartHandshake,
      badge: 'Bespoke Touches',
    },
    {
      title: 'Hygiene and Care',
      description: 'A relentless focus on hygienic preparation, clean-room food handling, rigorous quality checks, and temperature-controlled storage.',
      icon: CheckCircle2,
      badge: 'Food Safety First',
    },
    {
      title: 'Innovation',
      description: 'Exploring new flavours, unexpected combinations (saffron, roasted nuts, speculoos), and scalable startup confectionery techniques.',
      icon: Lightbulb,
      badge: 'Future Forward',
    },
  ];

  return (
    <section id="why-melora" className="py-24 bg-ivory-200 border-t border-caramel-300/60 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-xs font-bold tracking-[0.2em] text-gold-600 uppercase">
            Crafted With Intention
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold text-cocoa-700 mt-2">
            Why Choose MELORA?
          </h2>
          <p className="mt-4 text-base sm:text-lg text-cocoa-600 font-light">
            At MELORA, we believe that great chocolate begins with attention to every little detail.
          </p>
        </div>

        {/* 5 Pillars Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8 mb-20">
          {pillars.map((pillar, idx) => {
            const Icon = pillar.icon;
            return (
              <div
                key={idx}
                className="bg-white rounded-3xl p-7 shadow-sm hover:shadow-xl border border-caramel-300/80 hover:border-gold-500/70 transition-all duration-300 flex flex-col justify-between group"
              >
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <div className="w-12 h-12 rounded-2xl bg-cocoa-700/10 group-hover:bg-cocoa-700 text-cocoa-700 group-hover:text-gold-300 flex items-center justify-center transition-colors">
                      <Icon className="w-6 h-6" />
                    </div>
                    <span className="text-[10px] font-bold text-gold-600 uppercase tracking-wider bg-gold-500/10 px-2.5 py-1 rounded-full border border-gold-500/20">
                      {pillar.badge}
                    </span>
                  </div>

                  <h3 className="font-serif font-bold text-xl text-cocoa-700 group-hover:text-gold-600 transition-colors">
                    {pillar.title}
                  </h3>

                  <p className="text-sm text-cocoa-600/90 mt-2.5 leading-relaxed font-light">
                    {pillar.description}
                  </p>
                </div>

                <div className="pt-4 mt-4 border-t border-caramel-200/60 flex items-center gap-1.5 text-xs text-gold-600 font-semibold">
                  <Sparkles className="w-3.5 h-3.5 text-gold-500" />
                  <span>The MELORA Standard</span>
                </div>
              </div>
            );
          })}
        </div>

        {/* Interactive Comparison Matrix */}
        <div className="bg-white rounded-3xl p-6 sm:p-10 shadow-lg border border-caramel-300">
          <div className="text-center max-w-2xl mx-auto mb-8">
            <span className="text-xs uppercase font-bold text-gold-600 tracking-wider">The Difference You Can Taste</span>
            <h3 className="font-serif text-2xl sm:text-3xl font-bold text-cocoa-700 mt-1">
              MELORA Handcrafted Couverture vs Mass-Market Chocolates
            </h3>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead>
                <tr className="border-b-2 border-caramel-300 text-cocoa-700">
                  <th className="py-3 px-4 font-serif font-bold">Quality Dimension</th>
                  <th className="py-3 px-4 bg-cocoa-700 text-gold-300 font-serif font-bold rounded-t-xl text-center">
                    MELORA Couverture
                  </th>
                  <th className="py-3 px-4 text-cocoa-500 font-normal text-center">
                    Typical Mass-Market Bars
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-caramel-200">
                <tr>
                  <td className="py-3.5 px-4 font-semibold text-cocoa-700">Core Fat Source</td>
                  <td className="py-3.5 px-4 bg-cocoa-700/5 text-emerald-800 font-semibold text-center flex items-center justify-center gap-1.5">
                    <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                    <span>100% Pure Cocoa Butter</span>
                  </td>
                  <td className="py-3.5 px-4 text-cocoa-500 text-center">
                    <span className="text-ruby-700">Cheap Palm / Vegetable Oil</span>
                  </td>
                </tr>
                <tr>
                  <td className="py-3.5 px-4 font-semibold text-cocoa-700">Melting Sensation</td>
                  <td className="py-3.5 px-4 bg-cocoa-700/5 text-emerald-800 font-semibold text-center flex items-center justify-center gap-1.5">
                    <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                    <span>Silky melt at 34°C body temp</span>
                  </td>
                  <td className="py-3.5 px-4 text-cocoa-500 text-center">
                    <span className="text-ruby-700">Waxy film coats the mouth</span>
                  </td>
                </tr>
                <tr>
                  <td className="py-3.5 px-4 font-semibold text-cocoa-700">Summer Delivery Protection</td>
                  <td className="py-3.5 px-4 bg-cocoa-700/5 text-emerald-800 font-semibold text-center flex items-center justify-center gap-1.5">
                    <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                    <span>Thermal Cold-Chain Gel Insulation</span>
                  </td>
                  <td className="py-3.5 px-4 text-cocoa-500 text-center">
                    <span className="text-ruby-700">Standard courier (frequent melts)</span>
                  </td>
                </tr>
                <tr>
                  <td className="py-3.5 px-4 font-semibold text-cocoa-700">Gifting Customization</td>
                  <td className="py-3.5 px-4 bg-cocoa-700/5 text-emerald-800 font-semibold text-center flex items-center justify-center gap-1.5">
                    <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                    <span>Custom Monograms, Box & Wax Note</span>
                  </td>
                  <td className="py-3.5 px-4 text-cocoa-500 text-center">
                    <span>Generic pre-printed cardboard box</span>
                  </td>
                </tr>
                <tr>
                  <td className="py-3.5 px-4 font-semibold text-cocoa-700">Vegetarian & Eggless</td>
                  <td className="py-3.5 px-4 bg-cocoa-700/5 text-emerald-800 font-semibold text-center flex items-center justify-center gap-1.5">
                    <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                    <span>100% Certified Vegetarian</span>
                  </td>
                  <td className="py-3.5 px-4 text-cocoa-500 text-center">
                    <span>Varies / Potential Cross-contaminants</span>
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>

      </div>
    </section>
  );
}
