import React from 'react';
import { ShieldCheck, Heart, FileText, CheckCircle, ThermometerSnowflake, AlertTriangle, Scale, Lock } from 'lucide-react';

export default function QualityAndCommitment() {
  const commitments = [
    {
      title: 'Responsible Sourcing',
      desc: 'Partnering with certified cacao estates that uphold fair labor, high fermentation standards, and single-origin transparency.',
      icon: Heart,
    },
    {
      title: 'Hygienic Preparation & Handling',
      desc: 'Sanitized clean-room facility in Haryana with strict headgear, gloves, and stainless steel tempering equipment.',
      icon: ShieldCheck,
    },
    {
      title: 'Standardised Recipes & Processes',
      desc: 'Exact conching temperatures and humidity calibrations ensure uniform snap, gloss, and melt across every batch.',
      icon: Scale,
    },
    {
      title: 'Thermal Storage & Packaging',
      desc: 'Stored in 18°C temperature-controlled vaults and dispatched with specialized food-grade cooling elements.',
      icon: ThermometerSnowflake,
    },
    {
      title: 'Quality Checks & Customer Feedback',
      desc: 'Every batch undergoes sensory tasting, tempering gloss audits, and weight verification before hand-packaging.',
      icon: CheckCircle,
    },
    {
      title: 'Allergen Awareness & Transparent Labels',
      desc: 'Clear disclosure of tree nuts, dairy, and gluten allergens with complete ingredient and nutritional disclosures.',
      icon: FileText,
    },
  ];

  return (
    <section className="py-24 bg-ivory-100 border-t border-caramel-300 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-xs font-bold tracking-[0.2em] text-gold-600 uppercase">
            Standards & Food Safety
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold text-cocoa-700 mt-2">
            Our Commitment to Quality
          </h2>
          <p className="mt-3 text-lg font-serif italic text-gold-700">
            "Good Chocolate. Thoughtful Craftsmanship."
          </p>
          <p className="mt-2 text-sm sm:text-base text-cocoa-600 font-light">
            At MELORA, we aim to maintain consistency and quality at every stage of production. Trust is built through quality, consistency and customer satisfaction.
          </p>
        </div>

        {/* 6 Commitments Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-14">
          {commitments.map((item, idx) => {
            const Icon = item.icon;
            return (
              <div
                key={idx}
                className="bg-white rounded-2xl p-6 shadow-sm border border-caramel-300 hover:border-gold-500 hover:shadow-md transition-all flex items-start gap-4"
              >
                <div className="w-10 h-10 rounded-xl bg-cocoa-700/10 text-cocoa-700 flex items-center justify-center shrink-0 mt-0.5">
                  <Icon className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="font-serif font-bold text-base text-cocoa-700">
                    {item.title}
                  </h3>
                  <p className="text-xs text-cocoa-600 mt-1.5 leading-relaxed">
                    {item.desc}
                  </p>
                </div>
              </div>
            );
          })}
        </div>

        {/* Regulatory & FSSAI Business Notice Card (Fulfilling Section 11) */}
        <div className="bg-caramel-100 rounded-3xl p-6 sm:p-8 border border-caramel-300/80 shadow-inner">
          <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4 border-b border-caramel-300/60 pb-5 mb-5">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-gold-500/20 text-gold-700 flex items-center justify-center shrink-0">
                <ShieldCheck className="w-6 h-6" />
              </div>
              <div>
                <h4 className="font-serif font-bold text-base text-cocoa-700">
                  Regulatory Transparency & Food Business Integrity
                </h4>
                <p className="text-xs text-cocoa-600">
                  Commitment to statutory compliance under Food Safety and Standards Authority of India (FSSAI).
                </p>
              </div>
            </div>
            <span className="text-[11px] font-mono bg-white text-cocoa-700 px-3 py-1.5 rounded-full border border-caramel-300 font-semibold shrink-0">
              FSSAI Reg. in Progress (Haryana)
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 text-xs text-cocoa-600">
            <div className="space-y-1">
              <strong className="text-cocoa-700 block font-semibold">100% Pure Couverture</strong>
              <p className="text-[11px] text-cocoa-500">We do not mislabel compound chocolates. Pure cocoa butter verified.</p>
            </div>
            <div className="space-y-1">
              <strong className="text-cocoa-700 block font-semibold">Clean Labeling</strong>
              <p className="text-[11px] text-cocoa-500">Full disclosure of ingredients, net weight, batch number & best-before dates.</p>
            </div>
            <div className="space-y-1">
              <strong className="text-cocoa-700 block font-semibold">Customer Policies</strong>
              <p className="text-[11px] text-cocoa-500">Transparent cold-chain transit replacement & tamper-evident safety seals.</p>
            </div>
            <div className="space-y-1">
              <strong className="text-cocoa-700 block font-semibold">No False Claims</strong>
              <p className="text-[11px] text-cocoa-500">No misleading health assertions. Only authentic artisanal taste and honest craftsmanship.</p>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
}
