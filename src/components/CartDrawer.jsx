import React, { useState } from 'react';
import { X, Trash2, ShoppingBag, ArrowRight, Sparkles, ShieldCheck, CheckCircle2, Gift } from 'lucide-react';
import confetti from 'canvas-confetti';

export default function CartDrawer({
  isOpen,
  onClose,
  cartItems,
  onUpdateQuantity,
  onRemoveItem,
  onClearCart,
}) {
  const [promoCode, setPromoCode] = useState('');
  const [appliedPromo, setAppliedPromo] = useState(null);
  const [promoError, setPromoError] = useState('');
  const [isCheckingOut, setIsCheckingOut] = useState(false);
  const [orderSuccess, setOrderSuccess] = useState(false);

  if (!isOpen) return null;

  // Subtotal calculation
  const subtotal = cartItems.reduce((acc, item) => acc + item.price * (item.quantity || 1), 0);
  
  // Free shipping threshold ₹799
  const freeShippingThreshold = 799;
  const isFreeShipping = subtotal >= freeShippingThreshold || subtotal === 0;
  const shippingFee = isFreeShipping ? 0 : 99;

  // Promo code calculation
  const discount = appliedPromo === 'MELORA10' ? Math.round(subtotal * 0.10) : 0;
  const finalTotal = Math.max(0, subtotal - discount + shippingFee);

  const handleApplyPromo = () => {
    if (promoCode.trim().toUpperCase() === 'MELORA10') {
      setAppliedPromo('MELORA10');
      setPromoError('');
    } else {
      setPromoError('Invalid code. Use MELORA10 for 10% off');
    }
  };

  const handleSimulateCheckout = () => {
    setIsCheckingOut(true);
    setTimeout(() => {
      setIsCheckingOut(false);
      setOrderSuccess(true);
      confetti({
        particleCount: 120,
        spread: 80,
        origin: { y: 0.5 },
        colors: ['#C4A15A', '#38231C', '#D7C2A4', '#8B263E', '#2E7D32']
      });
    }, 1500);
  };

  const handleResetAndClose = () => {
    onClearCart();
    setOrderSuccess(false);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 overflow-hidden animate-fadeIn">
      {/* Backdrop */}
      <div 
        className="absolute inset-0 bg-cocoa-950/70 backdrop-blur-sm transition-opacity"
        onClick={onClose}
      />

      <div className="fixed inset-y-0 right-0 max-w-full flex pl-10">
        <div className="w-screen max-w-md bg-ivory-100 shadow-2xl flex flex-col border-l border-gold-500/30 text-cocoa-700">
          
          {/* Header */}
          <div className="p-5 bg-cocoa-800 text-ivory-100 flex items-center justify-between border-b border-gold-500/30">
            <div className="flex items-center gap-2.5">
              <div className="w-8 h-8 rounded-full bg-gold-500/20 flex items-center justify-center text-gold-400">
                <ShoppingBag className="w-4 h-4" />
              </div>
              <div>
                <h3 className="font-serif font-bold text-lg text-ivory-100">Your Tasting Bag</h3>
                <span className="text-[10px] text-caramel-300 font-mono">
                  {cartItems.reduce((acc, item) => acc + (item.quantity || 1), 0)} Creations
                </span>
              </div>
            </div>
            <button
              onClick={onClose}
              className="p-1.5 rounded-full hover:bg-cocoa-700 text-caramel-300 hover:text-ivory-100 transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Free Shipping Progress Bar */}
          <div className="bg-cocoa-900 text-caramel-200 px-5 py-2.5 text-xs border-b border-gold-500/20">
            {isFreeShipping ? (
              <p className="flex items-center gap-1.5 text-emerald-400 font-medium">
                <CheckCircle2 className="w-3.5 h-3.5" />
                <span>You unlocked <strong>Free Cold-Chain Thermal Delivery!</strong></span>
              </p>
            ) : (
              <div className="space-y-1">
                <p>
                  Add <strong className="text-gold-400">₹{freeShippingThreshold - subtotal}</strong> more for free cold-chain insulated delivery!
                </p>
                <div className="w-full h-1.5 bg-cocoa-950 rounded-full overflow-hidden">
                  <div 
                    className="h-full gold-gradient transition-all duration-300"
                    style={{ width: `${Math.min(100, (subtotal / freeShippingThreshold) * 100)}%` }}
                  />
                </div>
              </div>
            )}
          </div>

          {/* Body: Items or Success or Empty */}
          {orderSuccess ? (
            <div className="flex-1 p-8 flex flex-col items-center justify-center text-center space-y-4 animate-fadeIn">
              <div className="w-16 h-16 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center shadow-lg">
                <CheckCircle2 className="w-10 h-10" />
              </div>
              <h4 className="font-serif font-bold text-2xl text-cocoa-800">
                Order Placed With Love!
              </h4>
              <p className="text-xs text-cocoa-600 leading-relaxed max-w-xs">
                Your chocolates are being freshly tempered and packed in our sub-zero thermal cold-chain insulation in Haryana. A confirmation dispatch note has been simulated!
              </p>
              <div className="p-3 rounded-xl bg-caramel-200/60 border border-caramel-300 text-xs text-cocoa-700 w-full max-w-xs text-left">
                <span className="font-mono text-[10px] text-gold-700 block uppercase">Order Reference:</span>
                <strong className="font-mono">#MELORA-{Math.floor(100000 + Math.random() * 900000)}</strong>
                <span className="text-[11px] text-cocoa-500 block mt-1">Zero-Melt Delivery Protected</span>
              </div>
              <button
                onClick={handleResetAndClose}
                className="mt-4 px-6 py-3 rounded-full gold-gradient text-cocoa-900 font-bold text-xs uppercase tracking-wider shadow-md"
              >
                Back to Shop
              </button>
            </div>
          ) : cartItems.length === 0 ? (
            <div className="flex-1 p-8 flex flex-col items-center justify-center text-center space-y-4">
              <div className="w-16 h-16 rounded-full bg-caramel-200 flex items-center justify-center text-cocoa-500">
                <ShoppingBag className="w-8 h-8 text-cocoa-600" />
              </div>
              <h4 className="font-serif font-bold text-xl text-cocoa-700">Your bag is empty.</h4>
              <p className="text-xs text-cocoa-500 max-w-xs leading-relaxed">
                Explore our signature collections or build your own custom gift box to begin your chocolate journey.
              </p>
              <button
                onClick={onClose}
                className="px-6 py-2.5 rounded-full bg-cocoa-700 text-gold-300 font-bold text-xs"
              >
                Explore Chocolates
              </button>
            </div>
          ) : (
            <div className="flex-1 overflow-y-auto p-5 space-y-4">
              {cartItems.map((item, index) => (
                <div
                  key={`${item.id}-${index}`}
                  className="bg-white rounded-2xl p-3.5 shadow-sm border border-caramel-300/80 flex gap-3 text-left relative"
                >
                  {/* Thumbnail */}
                  <div className="w-18 h-18 sm:w-20 sm:h-20 rounded-xl overflow-hidden bg-cocoa-900 shrink-0">
                    <img
                      src={item.image}
                      alt={item.name}
                      className="w-full h-full object-cover"
                    />
                  </div>

                  {/* Details */}
                  <div className="flex-1 min-w-0 flex flex-col justify-between">
                    <div>
                      <div className="flex items-start justify-between gap-1">
                        <h4 className="font-serif font-bold text-sm text-cocoa-700 truncate">
                          {item.name}
                        </h4>
                        <button
                          onClick={() => onRemoveItem(index)}
                          className="text-cocoa-400 hover:text-ruby-600 p-1"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>

                      {/* If custom box, show gift details */}
                      {item.customDetails ? (
                        <div className="mt-1 p-1.5 rounded-lg bg-ivory-100 text-[10px] space-y-0.5 border border-caramel-300/60">
                          <p className="text-cocoa-700">
                            <strong>To: </strong>{item.customDetails.recipient} ({item.customDetails.occasion})
                          </p>
                          <p className="text-cocoa-500 truncate">
                            <strong>Note: </strong>"{item.customDetails.message}"
                          </p>
                          <p className="text-gold-700 font-mono">
                            {item.customDetails.boxCount} Custom Selected Truffles
                          </p>
                        </div>
                      ) : (
                        <span className="text-[11px] text-cocoa-500 block">{item.weight}</span>
                      )}
                    </div>

                    <div className="flex items-center justify-between pt-2 mt-1">
                      <span className="font-serif font-bold text-sm text-cocoa-700">
                        ₹{item.price * (item.quantity || 1)}
                      </span>

                      {/* Quantity Toggles */}
                      <div className="flex items-center border border-caramel-300 rounded-lg bg-ivory-50 text-xs">
                        <button
                          onClick={() => onUpdateQuantity(index, (item.quantity || 1) - 1)}
                          className="px-2 py-0.5 text-cocoa-700 hover:bg-caramel-200"
                        >
                          -
                        </button>
                        <span className="px-2 py-0.5 font-bold font-mono">
                          {item.quantity || 1}
                        </span>
                        <button
                          onClick={() => onUpdateQuantity(index, (item.quantity || 1) + 1)}
                          className="px-2 py-0.5 text-cocoa-700 hover:bg-caramel-200"
                        >
                          +
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* Footer Checkout Bar */}
          {!orderSuccess && cartItems.length > 0 && (
            <div className="p-5 bg-white border-t border-caramel-300 shadow-lg space-y-3">
              
              {/* Promo Code Input */}
              <div className="flex gap-2">
                <input
                  type="text"
                  placeholder="Promo Code (Try MELORA10)"
                  value={promoCode}
                  onChange={(e) => setPromoCode(e.target.value)}
                  className="flex-1 px-3 py-1.5 text-xs rounded-xl border border-caramel-300 focus:outline-none focus:border-gold-500 uppercase font-mono"
                />
                <button
                  onClick={handleApplyPromo}
                  className="px-3 py-1.5 rounded-xl bg-cocoa-700 text-gold-300 font-bold text-xs hover:bg-cocoa-800"
                >
                  Apply
                </button>
              </div>

              {promoError && (
                <p className="text-[11px] text-ruby-600 font-medium">{promoError}</p>
              )}
              {appliedPromo && (
                <p className="text-[11px] text-emerald-600 font-semibold flex items-center gap-1">
                  <CheckCircle2 className="w-3.5 h-3.5" /> 10% Discount Applied!
                </p>
              )}

              {/* Bill Details */}
              <div className="space-y-1.5 text-xs text-cocoa-600 pt-2 border-t border-caramel-200">
                <div className="flex justify-between">
                  <span>Subtotal</span>
                  <span>₹{subtotal}</span>
                </div>
                {discount > 0 && (
                  <div className="flex justify-between text-emerald-700 font-semibold">
                    <span>Promo Discount (10%)</span>
                    <span>-₹{discount}</span>
                  </div>
                )}
                <div className="flex justify-between">
                  <span>Cold-Chain Insulated Shipping</span>
                  <span>{isFreeShipping ? <strong className="text-emerald-600">FREE</strong> : `₹${shippingFee}`}</span>
                </div>
                <div className="flex justify-between text-sm font-bold text-cocoa-800 pt-2 border-t border-caramel-200">
                  <span>Order Total (Incl. Taxes)</span>
                  <span className="font-serif text-base text-cocoa-900">₹{finalTotal}</span>
                </div>
              </div>

              {/* Checkout Button */}
              <button
                onClick={handleSimulateCheckout}
                disabled={isCheckingOut}
                className="w-full py-3.5 rounded-xl gold-gradient text-cocoa-900 font-bold text-sm tracking-wide shadow-lg hover:shadow-xl hover:scale-[1.01] transition-all flex items-center justify-center gap-2"
              >
                {isCheckingOut ? (
                  <span>Securing Cold-Chain Order...</span>
                ) : (
                  <>
                    <span>Place Order · ₹{finalTotal}</span>
                    <ArrowRight className="w-4 h-4" />
                  </>
                )}
              </button>

              <div className="flex items-center justify-center gap-3 text-[10px] text-cocoa-500 pt-1">
                <span className="flex items-center gap-1">
                  <ShieldCheck className="w-3.5 h-3.5 text-gold-600" /> 100% Zero-Melt Guarantee
                </span>
                <span>•</span>
                <span>All Major UPI & Cards Accepted</span>
              </div>

            </div>
          )}

        </div>
      </div>
    </div>
  );
}
