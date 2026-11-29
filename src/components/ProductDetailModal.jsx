import React, { useState } from 'react';
import { X, Star, ShoppingBag, ShieldCheck, Heart, Sparkles, Check } from 'lucide-react';

export default function ProductDetailModal({ product, onClose, onAddToCart }) {
  const [quantity, setQuantity] = useState(1);
  const [added, setAdded] = useState(false);

  if (!product) return null;

  const handleAdd = () => {
    for (let i = 0; i < quantity; i++) {
      onAddToCart(product);
    }
    setAdded(true);
    setTimeout(() => {
      setAdded(false);
      onClose();
    }, 800);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-cocoa-950/80 backdrop-blur-sm animate-fadeIn">
      <div 
        className="bg-white rounded-3xl max-w-2xl w-full overflow-hidden shadow-2xl border border-gold-500/30 relative max-h-[90vh] flex flex-col md:flex-row"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 z-20 w-8 h-8 rounded-full bg-white/80 hover:bg-white text-cocoa-700 flex items-center justify-center shadow focus:outline-none"
        >
          <X className="w-4 h-4" />
        </button>

        {/* Product Visual */}
        <div className="md:w-1/2 relative bg-cocoa-900 min-h-[260px] md:min-h-full">
          <img
            src={product.image}
            alt={product.name}
            className="w-full h-full object-cover filter saturate-105"
          />
          <div className="absolute bottom-3 left-3 bg-cocoa-900/90 backdrop-blur-sm text-gold-300 text-xs px-3 py-1 rounded-full border border-gold-500/30 font-medium">
            {product.cocoaPercent}
          </div>
        </div>

        {/* Product Details */}
        <div className="md:w-1/2 p-6 sm:p-8 flex flex-col justify-between overflow-y-auto max-h-[60vh] md:max-h-none text-left">
          <div className="space-y-4">
            <div>
              <div className="flex items-center justify-between text-xs text-gold-600 font-semibold uppercase tracking-wider">
                <span>{product.categoryName}</span>
                <div className="flex items-center gap-1">
                  <Star className="w-3.5 h-3.5 fill-gold-500 text-gold-500" />
                  <span>{product.rating}</span>
                </div>
              </div>

              <h3 className="font-serif font-bold text-2xl text-cocoa-700 mt-1">
                {product.name}
              </h3>
              <p className="text-xs text-cocoa-500 mt-1">{product.subtitle}</p>
            </div>

            {/* Price block */}
            <div className="flex items-baseline gap-2 pt-2 border-t border-caramel-200">
              <span className="font-serif font-bold text-2xl text-cocoa-700">₹{product.price}</span>
              <span className="text-sm text-cocoa-400 line-through">₹{product.originalPrice}</span>
              <span className="text-xs text-cocoa-500 font-medium">({product.weight})</span>
            </div>

            {/* Description */}
            <p className="text-xs sm:text-sm text-cocoa-600 leading-relaxed font-light">
              {product.description}
            </p>

            {/* Tasting Notes */}
            <div>
              <span className="text-[11px] font-bold text-cocoa-700 uppercase tracking-wider block mb-1">
                Flavor & Aroma Notes:
              </span>
              <div className="flex flex-wrap gap-1.5">
                {product.flavorNotes.map((note, idx) => (
                  <span
                    key={idx}
                    className="text-xs bg-gold-500/10 text-gold-700 px-2.5 py-1 rounded-full border border-gold-500/20 font-medium"
                  >
                    {note}
                  </span>
                ))}
              </div>
            </div>

            {/* Ingredients & Allergens */}
            <div className="p-3 rounded-xl bg-ivory-100 border border-caramel-300/80 text-[11px] space-y-1">
              <p className="text-cocoa-700">
                <strong>Ingredients: </strong>{product.ingredients}
              </p>
              <p className="text-cocoa-500">
                <strong>Allergens: </strong>{product.allergyInfo}
              </p>
            </div>
          </div>

          {/* Action Row */}
          <div className="pt-6 mt-4 border-t border-caramel-200 flex items-center gap-3">
            <div className="flex items-center border border-caramel-300 rounded-xl bg-ivory-50">
              <button
                onClick={() => setQuantity(Math.max(1, quantity - 1))}
                className="px-3 py-1.5 text-cocoa-700 font-bold hover:bg-caramel-200 rounded-l-xl"
              >
                -
              </button>
              <span className="px-3 py-1.5 text-xs font-bold text-cocoa-700 font-mono">
                {quantity}
              </span>
              <button
                onClick={() => setQuantity(quantity + 1)}
                className="px-3 py-1.5 text-cocoa-700 font-bold hover:bg-caramel-200 rounded-r-xl"
              >
                +
              </button>
            </div>

            <button
              onClick={handleAdd}
              className={`flex-1 py-3 px-4 rounded-xl font-bold text-xs sm:text-sm transition-all duration-300 flex items-center justify-center gap-2 shadow-md ${
                added ? 'bg-emerald-600 text-white' : 'bg-cocoa-700 text-gold-300 hover:bg-cocoa-800'
              }`}
            >
              {added ? (
                <>
                  <Check className="w-4 h-4" />
                  <span>Added {quantity} to Bag!</span>
                </>
              ) : (
                <>
                  <ShoppingBag className="w-4 h-4" />
                  <span>Add to Bag · ₹{product.price * quantity}</span>
                </>
              )}
            </button>
          </div>

        </div>
      </div>
    </div>
  );
}
