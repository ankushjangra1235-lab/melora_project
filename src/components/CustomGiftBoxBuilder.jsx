import React, { useState } from 'react';
import { BOX_SIZES, BOX_THEMES, CUSTOM_TRUFFLE_OPTIONS } from '../data/products';
import { Gift, Check, Sparkles, RefreshCw, ShoppingBag, Heart, ArrowRight } from 'lucide-react';
import confetti from 'canvas-confetti';

export default function CustomGiftBoxBuilder({ onAddCustomBoxToCart }) {
  const [selectedSize, setSelectedSize] = useState(BOX_SIZES[1]); // Default 9 pieces
  const [selectedTheme, setSelectedTheme] = useState(BOX_THEMES[0]);
  const [trayTruffles, setTrayTruffles] = useState([]);
  const [recipientName, setRecipientName] = useState('');
  const [occasion, setOccasion] = useState('Birthday');
  const [cardMessage, setCardMessage] = useState('Wishing you a celebration as rich and sweet as these handcrafted chocolates!');
  const [senderName, setSenderName] = useState('');
  const [step, setStep] = useState(1); // 1: Size, 2: Truffles, 3: Style & Note

  // Add truffle to tray
  const handleAddTruffle = (truffle) => {
    if (trayTruffles.length < selectedSize.count) {
      setTrayTruffles([...trayTruffles, truffle]);
    }
  };

  // Remove truffle at index
  const handleRemoveTruffle = (index) => {
    const updated = [...trayTruffles];
    updated.splice(index, 1);
    setTrayTruffles(updated);
  };

  // Change box size (reset or trim if needed)
  const handleSizeChange = (size) => {
    setSelectedSize(size);
    if (trayTruffles.length > size.count) {
      setTrayTruffles(trayTruffles.slice(0, size.count));
    }
  };

  // Auto-fill random chef selection
  const handleAutoFill = () => {
    const filled = [];
    for (let i = 0; i < selectedSize.count; i++) {
      const randomOption = CUSTOM_TRUFFLE_OPTIONS[i % CUSTOM_TRUFFLE_OPTIONS.length];
      filled.push(randomOption);
    }
    setTrayTruffles(filled);
  };

  const handleClear = () => {
    setTrayTruffles([]);
  };

  const isBoxFull = trayTruffles.length === selectedSize.count;

  const handleCompleteAndAddToCart = () => {
    // Fill remaining if any
    let finalTruffles = [...trayTruffles];
    if (finalTruffles.length < selectedSize.count) {
      const remainingCount = selectedSize.count - finalTruffles.length;
      for (let i = 0; i < remainingCount; i++) {
        finalTruffles.push(CUSTOM_TRUFFLE_OPTIONS[i % CUSTOM_TRUFFLE_OPTIONS.length]);
      }
    }

    const customBoxItem = {
      id: `custom-box-${Date.now()}`,
      name: `Custom Curated ${selectedSize.name}`,
      category: 'customised',
      categoryName: 'Custom Gift Box',
      price: selectedSize.price,
      originalPrice: Math.round(selectedSize.price * 1.25),
      weight: `${selectedSize.count} Artisanal Pieces`,
      image: 'https://images.unsplash.com/photo-1549007994-cb92caebd54b?auto=format&fit=crop&w=700&q=80',
      customDetails: {
        sizeName: selectedSize.name,
        boxCount: selectedSize.count,
        theme: selectedTheme.name,
        boxColor: selectedTheme.boxColor,
        ribbonColor: selectedTheme.ribbonColor,
        recipient: recipientName || 'Special Someone',
        sender: senderName || 'A Well Wisher',
        occasion: occasion,
        message: cardMessage,
        trufflesList: finalTruffles.map(t => t.name),
      }
    };

    confetti({
      particleCount: 80,
      spread: 70,
      origin: { y: 0.6 },
      colors: ['#C4A15A', '#38231C', '#D7C2A4', '#8B263E']
    });

    onAddCustomBoxToCart(customBoxItem);
  };

  return (
    <section id="custom-box" className="py-20 bg-gradient-to-b from-cocoa-900 via-cocoa-800 to-cocoa-900 text-ivory-100 relative overflow-hidden">
      
      {/* Decorative Glows */}
      <div className="absolute top-1/4 left-0 w-80 h-80 rounded-full bg-gold-500/10 blur-3xl pointer-events-none" />
      <div className="absolute bottom-1/4 right-0 w-80 h-80 rounded-full bg-caramel-400/10 blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-gold-500/15 border border-gold-500/30 text-gold-300 text-xs font-semibold uppercase tracking-wider mb-3">
            <Sparkles className="w-3.5 h-3.5 text-gold-400" />
            <span>Interactive Gift Studio</span>
          </div>
          <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold text-ivory-100">
            Create Your Custom Gift Box
          </h2>
          <p className="mt-3 text-base text-caramel-200/90 font-light">
            Make every celebration sweeter. Pick your favorite truffles, luxury keepsake box finish, satin ribbon, and personalized greeting card with live visual preview.
          </p>
        </div>

        {/* Step Indicator Navigation */}
        <div className="flex justify-center mb-10">
          <div className="inline-flex p-1.5 rounded-2xl bg-cocoa-950/80 border border-gold-500/30 gap-1 sm:gap-2">
            {[
              { num: 1, label: '1. Box Size' },
              { num: 2, label: '2. Fill Truffles' },
              { num: 3, label: '3. Style & Note' },
            ].map(s => (
              <button
                key={s.num}
                onClick={() => setStep(s.num)}
                className={`px-3 sm:px-5 py-2 rounded-xl text-xs sm:text-sm font-semibold transition-all ${
                  step === s.num
                    ? 'bg-gold-500 text-cocoa-900 shadow-md'
                    : 'text-caramel-300 hover:text-ivory-100 hover:bg-cocoa-800'
                }`}
              >
                {s.label}
              </button>
            ))}
          </div>
        </div>

        {/* Studio Workspace Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Left / Center: Interactive Controls for Current Step */}
          <div className="lg:col-span-7 space-y-6">
            
            {/* STEP 1: SELECT BOX SIZE */}
            {step === 1 && (
              <div className="bg-cocoa-800/90 rounded-3xl p-6 sm:p-8 border border-gold-500/30 shadow-xl space-y-6 animate-fadeIn">
                <div className="flex items-center justify-between">
                  <h3 className="font-serif text-xl sm:text-2xl font-bold text-gold-300">
                    Step 1: Choose Your Box Capacity
                  </h3>
                  <span className="text-xs text-caramel-300">Selected: {selectedSize.name}</span>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {BOX_SIZES.map((size) => {
                    const isSelected = selectedSize.id === size.id;
                    return (
                      <div
                        key={size.id}
                        onClick={() => handleSizeChange(size)}
                        className={`p-5 rounded-2xl cursor-pointer transition-all border text-left relative ${
                          isSelected
                            ? 'bg-gold-500/15 border-gold-400 shadow-lg shadow-gold-500/10 scale-[1.02]'
                            : 'bg-cocoa-900/60 border-gold-500/20 hover:border-gold-500/40 hover:bg-cocoa-900'
                        }`}
                      >
                        {size.popular && (
                          <span className="absolute top-3 right-3 text-[10px] bg-gold-500 text-cocoa-900 font-extrabold px-2 py-0.5 rounded-full uppercase">
                            Most Loved
                          </span>
                        )}
                        <span className="font-serif font-bold text-lg text-ivory-100 block">
                          {size.name}
                        </span>
                        <p className="text-xs text-caramel-300 mt-1">{size.desc}</p>
                        <div className="mt-4 flex items-baseline justify-between pt-2 border-t border-gold-500/20">
                          <span className="font-serif font-bold text-xl text-gold-400">₹{size.price}</span>
                          <span className="text-xs text-caramel-400 font-medium">({size.count} truffles)</span>
                        </div>
                      </div>
                    );
                  })}
                </div>

                <div className="pt-2 flex justify-end">
                  <button
                    onClick={() => setStep(2)}
                    className="px-6 py-3 rounded-full gold-gradient text-cocoa-900 font-bold text-sm flex items-center gap-2 hover:shadow-lg hover:shadow-gold-500/20"
                  >
                    <span>Proceed to Fill Truffles</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            )}

            {/* STEP 2: FILL TRUFFLES TRAY */}
            {step === 2 && (
              <div className="bg-cocoa-800/90 rounded-3xl p-6 sm:p-8 border border-gold-500/30 shadow-xl space-y-6 animate-fadeIn">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                  <div>
                    <h3 className="font-serif text-xl sm:text-2xl font-bold text-gold-300">
                      Step 2: Select Your Artisan Chocolates
                    </h3>
                    <p className="text-xs text-caramel-300 mt-0.5">
                      Click any creation below to add to your box. Fill all {selectedSize.count} slots.
                    </p>
                  </div>
                  <div className="flex items-center gap-2">
                    <button
                      onClick={handleAutoFill}
                      className="text-xs px-3 py-1.5 rounded-lg bg-gold-500/20 text-gold-300 hover:bg-gold-500/30 border border-gold-500/30 flex items-center gap-1.5 font-medium"
                    >
                      <Sparkles className="w-3.5 h-3.5" /> Auto-Fill Chef's Pick
                    </button>
                    {trayTruffles.length > 0 && (
                      <button
                        onClick={handleClear}
                        className="text-xs px-2.5 py-1.5 rounded-lg bg-ruby-900/40 text-ruby-300 hover:bg-ruby-900/60 font-medium"
                      >
                        Clear
                      </button>
                    )}
                  </div>
                </div>

                {/* Progress bar */}
                <div className="space-y-1.5">
                  <div className="flex justify-between text-xs font-semibold">
                    <span className="text-caramel-200">
                      Box Slots Filled: <strong className="text-gold-400">{trayTruffles.length} / {selectedSize.count}</strong>
                    </span>
                    <span className="text-gold-400">
                      {isBoxFull ? '✨ Box is Full!' : `${selectedSize.count - trayTruffles.length} slots left`}
                    </span>
                  </div>
                  <div className="w-full h-2 rounded-full bg-cocoa-950 overflow-hidden">
                    <div
                      className="h-full gold-gradient transition-all duration-300"
                      style={{ width: `${(trayTruffles.length / selectedSize.count) * 100}%` }}
                    />
                  </div>
                </div>

                {/* Truffles Palette Selection */}
                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3 max-h-96 overflow-y-auto pr-1">
                  {CUSTOM_TRUFFLE_OPTIONS.map((truffle) => (
                    <button
                      key={truffle.id}
                      onClick={() => handleAddTruffle(truffle)}
                      disabled={isBoxFull}
                      className={`p-3 rounded-xl border text-left flex items-start gap-2.5 transition-all ${
                        isBoxFull
                          ? 'opacity-60 cursor-not-allowed bg-cocoa-900/40 border-gold-500/10'
                          : 'bg-cocoa-900/70 border-gold-500/25 hover:border-gold-400 hover:bg-cocoa-900 hover:scale-[1.02]'
                      }`}
                    >
                      <div className="w-9 h-9 rounded-lg flex items-center justify-center shrink-0 shadow text-lg" style={{ backgroundColor: truffle.color }}>
                        {truffle.icon}
                      </div>
                      <div className="min-w-0">
                        <span className="font-serif font-semibold text-xs text-ivory-100 block truncate">
                          {truffle.name}
                        </span>
                        <span className="text-[10px] text-gold-400 block font-mono">{truffle.type}</span>
                        <p className="text-[10px] text-caramel-300 line-clamp-1 mt-0.5">{truffle.description}</p>
                      </div>
                    </button>
                  ))}
                </div>

                {/* Bottom Step Actions */}
                <div className="pt-2 flex justify-between items-center">
                  <button
                    onClick={() => setStep(1)}
                    className="text-xs text-caramel-300 hover:text-ivory-100"
                  >
                    ← Back to Size
                  </button>
                  <button
                    onClick={() => setStep(3)}
                    className="px-6 py-3 rounded-full gold-gradient text-cocoa-900 font-bold text-sm flex items-center gap-2 hover:shadow-lg"
                  >
                    <span>Proceed to Style & Ribbon</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            )}

            {/* STEP 3: STYLE, RIBBON & GREETING CARD */}
            {step === 3 && (
              <div className="bg-cocoa-800/90 rounded-3xl p-6 sm:p-8 border border-gold-500/30 shadow-xl space-y-6 animate-fadeIn">
                <div>
                  <h3 className="font-serif text-xl sm:text-2xl font-bold text-gold-300">
                    Step 3: Box Theme, Ribbon & Greeting
                  </h3>
                  <p className="text-xs text-caramel-300 mt-0.5">
                    Select a luxury keepsake finish and customize your heartfelt message.
                  </p>
                </div>

                {/* Box Theme selection */}
                <div className="space-y-2">
                  <label className="text-xs font-semibold text-gold-400 uppercase tracking-wider block">
                    Choose Luxury Box Finish & Ribbon:
                  </label>
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                    {BOX_THEMES.map((theme) => {
                      const isSelected = selectedTheme.id === theme.id;
                      return (
                        <button
                          key={theme.id}
                          onClick={() => setSelectedTheme(theme)}
                          className={`p-3 rounded-xl border text-center transition-all ${
                            isSelected
                              ? 'border-gold-400 bg-gold-500/15 shadow-md scale-105'
                              : 'border-gold-500/20 bg-cocoa-900/60 hover:bg-cocoa-900'
                          }`}
                        >
                          <div className="w-8 h-8 rounded-full mx-auto mb-2 border border-white/20 shadow-inner flex items-center justify-center" style={{ backgroundColor: theme.boxColor }}>
                            <div className="w-3 h-3 rounded-full" style={{ backgroundColor: theme.ribbonColor }} />
                          </div>
                          <span className="text-[11px] font-bold text-ivory-100 block">{theme.name}</span>
                          <span className="text-[9px] text-caramel-300 block">{theme.accentName}</span>
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Greeting Card Customization */}
                <div className="space-y-4 pt-2 border-t border-gold-500/20">
                  <label className="text-xs font-semibold text-gold-400 uppercase tracking-wider block">
                    Custom Wax-Sealed Greeting Card (Included Free):
                  </label>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <span className="text-xs text-caramel-200 block mb-1">Recipient Name</span>
                      <input
                        type="text"
                        placeholder="e.g., Ananya, Mom, Rajiv"
                        value={recipientName}
                        onChange={(e) => setRecipientName(e.target.value)}
                        className="w-full px-3 py-2 text-xs rounded-xl bg-cocoa-900 border border-gold-500/30 text-ivory-100 focus:outline-none focus:border-gold-400"
                      />
                    </div>
                    <div>
                      <span className="text-xs text-caramel-200 block mb-1">Occasion</span>
                      <select
                        value={occasion}
                        onChange={(e) => setOccasion(e.target.value)}
                        className="w-full px-3 py-2 text-xs rounded-xl bg-cocoa-900 border border-gold-500/30 text-ivory-100 focus:outline-none focus:border-gold-400"
                      >
                        <option value="Birthday">Birthday Celebration</option>
                        <option value="Anniversary">Anniversary & Romance</option>
                        <option value="Wedding">Wedding / Engagement</option>
                        <option value="Diwali">Diwali & Festival</option>
                        <option value="Gratitude">Gratitude & Thank You</option>
                        <option value="Corporate">Corporate Milestone</option>
                        <option value="Self Love">Just Because / Self Treat</option>
                      </select>
                    </div>
                  </div>

                  <div>
                    <span className="text-xs text-caramel-200 block mb-1">Personalized Card Message</span>
                    <textarea
                      rows={2}
                      maxLength={160}
                      value={cardMessage}
                      onChange={(e) => setCardMessage(e.target.value)}
                      className="w-full px-3 py-2 text-xs rounded-xl bg-cocoa-900 border border-gold-500/30 text-ivory-100 focus:outline-none focus:border-gold-400 resize-none"
                    />
                    <div className="flex justify-between text-[10px] text-caramel-400 mt-1">
                      <span>Printed on parchment paper with gold foil border</span>
                      <span>{cardMessage.length}/160 characters</span>
                    </div>
                  </div>
                </div>

                {/* Bottom Step Actions */}
                <div className="pt-2 flex justify-between items-center">
                  <button
                    onClick={() => setStep(2)}
                    className="text-xs text-caramel-300 hover:text-ivory-100"
                  >
                    ← Back to Truffles
                  </button>
                  <button
                    onClick={handleCompleteAndAddToCart}
                    className="px-6 py-3.5 rounded-full gold-gradient text-cocoa-900 font-bold text-sm flex items-center gap-2 hover:shadow-xl hover:shadow-gold-500/30 scale-105 transition-transform"
                  >
                    <ShoppingBag className="w-4 h-4" />
                    <span>Add Complete Box to Bag (₹{selectedSize.price})</span>
                  </button>
                </div>
              </div>
            )}

          </div>

          {/* Right Column: Live Interactive Box & Card Preview */}
          <div className="lg:col-span-5 sticky top-28">
            <div className="bg-cocoa-950/90 rounded-3xl p-6 border-2 border-gold-500/40 shadow-2xl space-y-6">
              
              <div className="flex items-center justify-between border-b border-gold-500/20 pb-3">
                <div>
                  <span className="text-[10px] text-gold-400 font-mono uppercase tracking-wider block">Real-time Visualization</span>
                  <h4 className="font-serif font-bold text-lg text-ivory-100">{selectedSize.name}</h4>
                </div>
                <div className="text-right">
                  <span className="font-serif font-bold text-xl text-gold-400">₹{selectedSize.price}</span>
                  <span className="text-[10px] text-caramel-400 block line-through">₹{Math.round(selectedSize.price * 1.25)}</span>
                </div>
              </div>

              {/* 3D-like Box Tray Graphic */}
              <div 
                className="rounded-2xl p-4 shadow-2xl relative border transition-all duration-500 overflow-hidden"
                style={{ backgroundColor: selectedTheme.boxColor, borderColor: selectedTheme.ribbonColor }}
              >
                {/* Satin Ribbon Overlay */}
                <div 
                  className="absolute top-0 bottom-0 left-1/2 -translate-x-1/2 w-6 shadow-md pointer-events-none opacity-85 z-20 flex items-center justify-center"
                  style={{ backgroundColor: selectedTheme.ribbonColor }}
                >
                  <div className="w-1 h-full bg-white/20" />
                </div>
                <div 
                  className="absolute left-0 right-0 top-1/2 -translate-y-1/2 h-6 shadow-md pointer-events-none opacity-85 z-20 flex items-center justify-center"
                  style={{ backgroundColor: selectedTheme.ribbonColor }}
                >
                  <div className="h-1 w-full bg-white/20" />
                </div>
                
                {/* Ribbon Bow Centerpiece */}
                <div 
                  className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-10 h-10 rounded-full shadow-lg z-30 flex items-center justify-center text-xs border border-white/40"
                  style={{ backgroundColor: selectedTheme.ribbonColor }}
                >
                  <span className="font-serif font-bold text-cocoa-900">M</span>
                </div>

                {/* Truffles Tray Grid */}
                <div className={`grid gap-2 relative z-10 p-2 bg-black/30 rounded-xl backdrop-blur-[2px] ${
                  selectedSize.count === 4 ? 'grid-cols-2' :
                  selectedSize.count === 9 ? 'grid-cols-3' :
                  selectedSize.count === 16 ? 'grid-cols-4' : 'grid-cols-5'
                }`}>
                  {Array.from({ length: selectedSize.count }).map((_, idx) => {
                    const truffle = trayTruffles[idx];
                    return (
                      <div
                        key={idx}
                        onClick={() => truffle && handleRemoveTruffle(idx)}
                        className={`aspect-square rounded-lg flex flex-col items-center justify-center text-center p-1 transition-all relative ${
                          truffle
                            ? 'shadow-md border border-white/20 hover:scale-105 cursor-pointer'
                            : 'border border-dashed border-gold-500/40 bg-white/5'
                        }`}
                        style={{ backgroundColor: truffle ? truffle.color : 'transparent' }}
                        title={truffle ? `Click to remove: ${truffle.name}` : 'Empty slot'}
                      >
                        {truffle ? (
                          <>
                            <span className="text-base sm:text-lg leading-none">{truffle.icon}</span>
                            <span className="text-[9px] font-bold text-white truncate max-w-full drop-shadow mt-0.5">
                              {truffle.name.split(' ')[0]}
                            </span>
                          </>
                        ) : (
                          <span className="text-[10px] text-gold-400/60 font-mono">+{idx + 1}</span>
                        )}
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Personalized Card Mini Preview */}
              <div className="p-4 rounded-xl bg-ivory-100 text-cocoa-900 shadow-md border-l-4 border-gold-500 text-left">
                <div className="flex items-center justify-between text-[11px] text-gold-700 font-semibold mb-1">
                  <span>MELORA BESPOKE NOTE</span>
                  <span>{occasion}</span>
                </div>
                <p className="font-serif italic text-xs font-semibold text-cocoa-800">
                  Dear {recipientName || 'Someone Special'},
                </p>
                <p className="text-xs text-cocoa-700 mt-1 font-serif italic">
                  "{cardMessage || 'A sweetest celebration made just for you.'}"
                </p>
                <p className="text-[10px] text-cocoa-500 text-right mt-2">
                  — Crafted with love by MELORA
                </p>
              </div>

              {/* Quick Add Button */}
              <button
                onClick={handleCompleteAndAddToCart}
                className="w-full py-3.5 rounded-2xl gold-gradient text-cocoa-900 font-bold text-sm tracking-wide shadow-xl flex items-center justify-center gap-2 hover:scale-[1.02] transition-transform"
              >
                <Gift className="w-4 h-4" />
                <span>Add Custom Box to Cart (₹{selectedSize.price})</span>
              </button>

              <div className="flex items-center justify-center gap-4 text-[11px] text-caramel-300">
                <span>❄️ Insulated Cold-Chain</span>
                <span>•</span>
                <span>✨ 100% Couverture</span>
                <span>•</span>
                <span>🎁 Velvet Keepsake</span>
              </div>

            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
