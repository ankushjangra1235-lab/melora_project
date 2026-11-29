import React, { useState } from 'react';
import { ChevronDown, HelpCircle, Sparkles } from 'lucide-react';

export default function FAQSection() {
  const [openIndex, setOpenIndex] = useState(0);

  const faqs = [
    {
      q: 'What types of chocolates does MELORA offer?',
      a: 'We offer six signature collections: 01. Designer Chocolates (artistic shapes & edible gold accents), 02. Dry Fruit Chocolates (roasted almonds, pistachios, cashews, walnuts), 03. Signature Chocolate Bars (single-estate dark, velvet milk & bourbon vanilla white), 04. Stuffed Chocolates (hazelnut gianduja, molten caramel & biscoff), 05. MELORA Gift Collections (luxury rigid keepsake hampers), and 06. Customised Chocolates (personalized names, initials & plaques).',
    },
    {
      q: 'Do you offer customised chocolates?',
      a: 'Yes! Customised shapes, messages, monogrammed initials, and bespoke gifting options are central to our brand. You can use our online "Custom Gift Box Builder" to curate your own box, or contact us for personalized wedding and milestone plaques.',
    },
    {
      q: 'Can I place bulk orders for weddings or corporate events?',
      a: 'Yes, absolutely. We accept bulk enquiries for weddings, corporate gifting, festive hampers, and special celebration return gifts. We offer tiered volume pricing, custom co-branded packaging sleeves, and complimentary tasting kits for bulk clients.',
    },
    {
      q: 'Do you offer online orders and summer delivery protection?',
      a: 'Yes, our online ordering system supports seamless delivery across India. To prevent melting in transit, all orders are shipped in specialized insulated thermal bubble packaging with food-grade sub-zero ice gel canisters.',
    },
    {
      q: 'Are MELORA chocolates vegetarian and free from palm oil?',
      a: 'Yes, 100% of MELORA chocolates are pure vegetarian (eggless) and made with 100% pure cocoa butter. We strictly avoid hydrogenated palm oils, chemical compounds, and artificial waxes.',
    },
    {
      q: 'How can I contact MELORA for special enquiries or collaborations?',
      a: 'You can contact us through our website enquiry form, email (contact@melorachocolates.com), or direct WhatsApp enquiry. Our workshop is based in Haryana, India.',
    },
  ];

  return (
    <section className="py-24 bg-ivory-100 border-t border-caramel-300 relative">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center mb-14">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-cocoa-700/10 border border-cocoa-700/20 text-cocoa-700 text-xs font-semibold uppercase tracking-wider mb-3">
            <HelpCircle className="w-3.5 h-3.5 text-gold-600" />
            <span>Got Questions?</span>
          </div>
          <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold text-cocoa-700">
            Frequently Asked Questions
          </h2>
          <p className="mt-3 text-base text-cocoa-600 font-light">
            Everything you need to know about our chocolates, customization, ordering and standards.
          </p>
        </div>

        {/* Accordions */}
        <div className="space-y-4">
          {faqs.map((faq, idx) => {
            const isOpen = openIndex === idx;
            return (
              <div
                key={idx}
                className="bg-white rounded-2xl border border-caramel-300 shadow-sm overflow-hidden transition-all duration-300"
              >
                <button
                  onClick={() => setOpenIndex(isOpen ? -1 : idx)}
                  className="w-full text-left p-5 sm:p-6 flex items-center justify-between gap-4 focus:outline-none"
                >
                  <span className="font-serif font-bold text-base sm:text-lg text-cocoa-700">
                    {faq.q}
                  </span>
                  <div className={`w-8 h-8 rounded-full bg-caramel-100 flex items-center justify-center shrink-0 transition-transform duration-300 ${isOpen ? 'rotate-180 bg-gold-500 text-white' : 'text-cocoa-700'}`}>
                    <ChevronDown className="w-4 h-4" />
                  </div>
                </button>

                {isOpen && (
                  <div className="px-5 sm:px-6 pb-6 pt-1 text-sm text-cocoa-600 leading-relaxed border-t border-caramel-200/60 bg-ivory-50/50 animate-fadeIn">
                    {faq.a}
                  </div>
                )}
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
