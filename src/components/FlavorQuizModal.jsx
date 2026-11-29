import React, { useState } from 'react';
import { X, Sparkles, Heart, ArrowRight, RotateCcw, ShoppingBag } from 'lucide-react';
import { PRODUCTS } from '../data/products';
import confetti from 'canvas-confetti';

export default function FlavorQuizModal({ isOpen, onClose, onAddToCart, onQuickView }) {
  const [step, setStep] = useState(0);
  const [answers, setAnswers] = useState({
    intensity: '',
    texture: '',
    vibe: '',
  });
  const [matchedProduct, setMatchedProduct] = useState(null);

  if (!isOpen) return null;

  const questions = [
    {
      title: 'What cocoa intensity speaks to your soul?',
      key: 'intensity',
      options: [
        { label: '🍫 Bold & Intense', desc: 'Dark chocolate 68% - 72% with floral berry notes', val: 'dark' },
        { label: '🥛 Silky & Creamy', desc: 'Caramel-kissed milk chocolate that melts effortlessly', val: 'milk' },
        { label: '🤍 Velvet White & Saffron', desc: 'Aromatic pure cocoa butter with Kashmiri kesar', val: 'white' },
      ],
    },
    {
      title: 'What texture texture delights your palate most?',
      key: 'texture',
      options: [
        { label: '🍯 Liquid Center Burst', desc: 'Molten fleur de sel caramel or fruit coulis', val: 'liquid' },
        { label: '🌰 Roasted Nutty Crunch', desc: 'Roasted California almonds, pistachios & walnuts', val: 'crunch' },
        { label: '🧈 Pure Smooth Velvety Melt', desc: 'Fine stone-ground gianduja and single estate bars', val: 'smooth' },
      ],
    },
    {
      title: 'What is your primary chocolate occasion?',
      key: 'vibe',
      options: [
        { label: '🎁 Thoughtful Luxury Gifting', desc: 'Impression for weddings, birthdays, or clients', val: 'gift' },
        { label: '☕ Quiet Personal Indulgence', desc: 'Pairing with espresso or an evening unwind', val: 'solo' },
        { label: '🎉 Festive Celebration With Family', desc: 'Hampers and rochers everyone can share', val: 'family' },
      ],
    },
  ];

  const handleSelectOption = (key, val) => {
    const updated = { ...answers, [key]: val };
    setAnswers(updated);

    if (step < questions.length - 1) {
      setStep(step + 1);
    } else {
      // Calculate match
      calculateResult(updated);
    }
  };

  const calculateResult = (finalAnswers) => {
    let result = PRODUCTS[0];
    if (finalAnswers.intensity === 'dark' && finalAnswers.texture === 'crunch') {
      result = PRODUCTS.find(p => p.id === 'mel-dry-03') || PRODUCTS[0];
    } else if (finalAnswers.texture === 'liquid') {
      result = PRODUCTS.find(p => p.id === 'mel-stuf-01') || PRODUCTS[0];
    } else if (finalAnswers.intensity === 'white') {
      result = PRODUCTS.find(p => p.id === 'mel-dry-01') || PRODUCTS[1];
    } else if (finalAnswers.vibe === 'gift') {
      result = PRODUCTS.find(p => p.id === 'mel-gift-01') || PRODUCTS[0];
    } else if (finalAnswers.texture === 'crunch') {
      result = PRODUCTS.find(p => p.id === 'mel-dry-02') || PRODUCTS[4];
    } else {
      result = PRODUCTS.find(p => p.id === 'mel-bar-03') || PRODUCTS[2];
    }

    setMatchedProduct(result);
    setStep(3); // Result screen

    confetti({
      particleCount: 70,
      spread: 60,
      origin: { y: 0.6 },
      colors: ['#C4A15A', '#D7C2A4', '#38231C']
    });
  };

  const handleReset = () => {
    setStep(0);
    setAnswers({ intensity: '', texture: '', vibe: '' });
    setMatchedProduct(null);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-cocoa-950/85 backdrop-blur-md animate-fadeIn">
      <div 
        className="bg-cocoa-900 border border-gold-500/40 text-ivory-100 rounded-3xl max-w-lg w-full p-6 sm:p-8 shadow-2xl relative"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 text-caramel-400 hover:text-ivory-100 p-2 focus:outline-none"
        >
          <X className="w-5 h-5" />
        </button>

        {step < 3 ? (
          <div>
            {/* Quiz Header */}
            <div className="flex items-center gap-2 text-gold-400 text-xs font-semibold uppercase tracking-wider mb-2">
              <Sparkles className="w-4 h-4" />
              <span>Taste Profiler · Question {step + 1} of 3</span>
            </div>

            <h3 className="font-serif text-2xl font-bold text-ivory-100 mb-6">
              {questions[step].title}
            </h3>

            {/* Options */}
            <div className="space-y-3">
              {questions[step].options.map((opt, i) => (
                <button
                  key={i}
                  onClick={() => handleSelectOption(questions[step].key, opt.val)}
                  className="w-full text-left p-4 rounded-2xl bg-cocoa-800/80 hover:bg-cocoa-800 border border-gold-500/20 hover:border-gold-400 transition-all flex items-start gap-3 group"
                >
                  <div className="w-6 h-6 rounded-full border border-gold-500/40 flex items-center justify-center shrink-0 mt-0.5 group-hover:bg-gold-500 group-hover:text-cocoa-900 text-xs font-bold transition-colors">
                    {String.fromCharCode(65 + i)}
                  </div>
                  <div>
                    <strong className="text-sm font-semibold text-ivory-100 block group-hover:text-gold-300">
                      {opt.label}
                    </strong>
                    <p className="text-xs text-caramel-300 mt-0.5">{opt.desc}</p>
                  </div>
                </button>
              ))}
            </div>

            {/* Progress indicators */}
            <div className="flex justify-between items-center mt-6 pt-4 border-t border-gold-500/20 text-xs text-caramel-400">
              <span>Find your chocolate soulmate in 30 seconds</span>
              <div className="flex gap-1.5">
                {[0, 1, 2].map(dot => (
                  <span
                    key={dot}
                    className={`w-2.5 h-2.5 rounded-full ${step === dot ? 'bg-gold-400' : 'bg-cocoa-700'}`}
                  />
                ))}
              </div>
            </div>
          </div>
        ) : (
          /* Result Screen */
          <div className="text-center space-y-4 animate-fadeIn">
            <div className="inline-flex items-center gap-1.5 text-xs text-gold-400 uppercase tracking-widest font-mono bg-gold-500/10 px-3 py-1 rounded-full border border-gold-500/30">
              <Sparkles className="w-3.5 h-3.5" />
              <span>Your Perfect Chocolate Match</span>
            </div>

            <h3 className="font-serif text-2xl font-bold text-ivory-100">
              {matchedProduct.name}
            </h3>

            <div className="relative rounded-2xl overflow-hidden aspect-[16/9] shadow-lg border border-gold-500/30 mx-auto max-w-sm">
              <img
                src={matchedProduct.image}
                alt={matchedProduct.name}
                className="w-full h-full object-cover filter saturate-105"
              />
              <span className="absolute bottom-2 left-2 bg-cocoa-900/90 text-gold-300 text-xs px-2.5 py-0.5 rounded-md font-medium">
                {matchedProduct.cocoaPercent}
              </span>
            </div>

            <p className="text-xs text-caramel-200 italic max-w-sm mx-auto">
              "{matchedProduct.subtitle}"
            </p>

            <div className="pt-2 flex flex-col sm:flex-row gap-3 justify-center">
              <button
                onClick={() => {
                  onAddToCart(matchedProduct);
                  onClose();
                }}
                className="py-3 px-6 rounded-xl gold-gradient text-cocoa-900 font-bold text-xs sm:text-sm flex items-center justify-center gap-2 shadow-lg"
              >
                <ShoppingBag className="w-4 h-4" />
                <span>Add Match to Bag (₹{matchedProduct.price})</span>
              </button>

              <button
                onClick={handleReset}
                className="py-3 px-4 rounded-xl bg-cocoa-800 hover:bg-cocoa-700 text-caramel-300 text-xs font-semibold flex items-center justify-center gap-1.5"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                <span>Retake Quiz</span>
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
