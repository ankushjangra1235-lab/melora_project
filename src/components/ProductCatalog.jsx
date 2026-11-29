import React, { useState, useMemo } from 'react';
import { CATEGORIES, PRODUCTS } from '../data/products';
import { Star, Eye, ShoppingBag, Sparkles, Filter, Search, Heart, Check } from 'lucide-react';

export default function ProductCatalog({ onAddToCart, onQuickView }) {
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [sortBy, setSortBy] = useState('featured');
  const [cocoaFilter, setCocoaFilter] = useState('all');
  const [addedItemEffect, setAddedItemEffect] = useState(null);

  const filteredProducts = useMemo(() => {
    return PRODUCTS.filter((item) => {
      // Category filter
      if (selectedCategory !== 'all' && item.category !== selectedCategory) {
        return false;
      }
      // Cocoa intensity filter
      if (cocoaFilter === 'dark' && !item.cocoaPercent.toLowerCase().includes('dark') && !item.cocoaPercent.includes('6') && !item.cocoaPercent.includes('7')) {
        return false;
      }
      if (cocoaFilter === 'milk' && !item.cocoaPercent.toLowerCase().includes('milk') && !item.cocoaPercent.includes('4') && !item.cocoaPercent.includes('5')) {
        return false;
      }
      if (cocoaFilter === 'white' && !item.cocoaPercent.toLowerCase().includes('white') && !item.name.toLowerCase().includes('white') && !item.name.toLowerCase().includes('saffron')) {
        return false;
      }
      if (cocoaFilter === 'nuts' && !item.flavorNotes.some(f => f.toLowerCase().includes('nut') || f.toLowerCase().includes('almond') || f.toLowerCase().includes('pistachio') || f.toLowerCase().includes('walnut'))) {
        return false;
      }
      // Search query
      if (searchQuery.trim() !== '') {
        const query = searchQuery.toLowerCase();
        const matchesName = item.name.toLowerCase().includes(query);
        const matchesSub = item.subtitle.toLowerCase().includes(query);
        const matchesCat = item.categoryName.toLowerCase().includes(query);
        const matchesNotes = item.flavorNotes.some(n => n.toLowerCase().includes(query));
        if (!matchesName && !matchesSub && !matchesCat && !matchesNotes) {
          return false;
        }
      }
      return true;
    }).sort((a, b) => {
      if (sortBy === 'price-low') return a.price - b.price;
      if (sortBy === 'price-high') return b.price - a.price;
      if (sortBy === 'rating') return b.rating - a.rating;
      return b.isBestseller ? 1 : -1; // featured
    });
  }, [selectedCategory, searchQuery, sortBy, cocoaFilter]);

  const handleAdd = (product, e) => {
    e.stopPropagation();
    onAddToCart(product);
    setAddedItemEffect(product.id);
    setTimeout(() => {
      setAddedItemEffect(null);
    }, 1200);
  };

  return (
    <section id="shop" className="py-20 bg-ivory-100 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <span className="text-xs font-bold tracking-[0.2em] text-gold-600 uppercase">
            Discover the World of MELORA
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold text-cocoa-700 mt-2">
            Our Chocolate Collection
          </h2>
          <p className="mt-3 text-base text-cocoa-600/80 font-light">
            Every creation is designed to bring together delightful flavours, beautiful presentation and memorable moments.
          </p>
        </div>

        {/* Category Tab Pills */}
        <div className="flex items-center gap-2 overflow-x-auto pb-4 no-scrollbar justify-start lg:justify-center mb-8">
          {CATEGORIES.map((cat) => {
            const isSelected = selectedCategory === cat.id;
            return (
              <button
                key={cat.id}
                onClick={() => setSelectedCategory(cat.id)}
                className={`px-5 py-2.5 rounded-full text-xs sm:text-sm font-semibold tracking-wide whitespace-nowrap transition-all duration-200 flex items-center gap-2 ${
                  isSelected
                    ? 'bg-cocoa-700 text-gold-300 shadow-md scale-105'
                    : 'bg-white text-cocoa-700 border border-caramel-300 hover:border-gold-500 hover:bg-caramel-100'
                }`}
              >
                <span>{cat.name}</span>
                <span className={`text-[10px] px-1.5 py-0.5 rounded-full font-mono ${
                  isSelected ? 'bg-cocoa-800 text-gold-400' : 'bg-caramel-200 text-cocoa-700'
                }`}>
                  {cat.count}
                </span>
              </button>
            );
          })}
        </div>

        {/* Filter & Search Bar */}
        <div className="bg-white rounded-2xl p-4 sm:p-5 shadow-sm border border-caramel-300/70 mb-10 flex flex-col md:flex-row items-center justify-between gap-4">
          
          {/* Search Input */}
          <div className="relative w-full md:w-80">
            <Search className="w-4 h-4 text-cocoa-500 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              placeholder="Search by flavor, nut, or name..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-10 pr-4 py-2 text-xs sm:text-sm rounded-xl border border-caramel-300 focus:outline-none focus:border-gold-500 bg-ivory-50 text-cocoa-700"
            />
            {searchQuery && (
              <button 
                onClick={() => setSearchQuery('')}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-xs text-cocoa-400 hover:text-cocoa-700"
              >
                ✕
              </button>
            )}
          </div>

          {/* Quick Sensory / Cocoa Intensity Pills */}
          <div className="flex items-center gap-1.5 overflow-x-auto w-full md:w-auto">
            <span className="text-xs text-cocoa-500 font-medium shrink-0 flex items-center gap-1 mr-1">
              <Filter className="w-3.5 h-3.5 text-gold-600" /> Flavor:
            </span>
            {[
              { id: 'all', label: 'All' },
              { id: 'dark', label: '🍫 Dark 60-72%' },
              { id: 'milk', label: '🥛 Velvet Milk' },
              { id: 'white', label: '🤍 White & Saffron' },
              { id: 'nuts', label: '🌰 Roasted Nuts' },
            ].map(pill => (
              <button
                key={pill.id}
                onClick={() => setCocoaFilter(pill.id)}
                className={`text-xs px-3 py-1.5 rounded-lg whitespace-nowrap transition-colors ${
                  cocoaFilter === pill.id
                    ? 'bg-gold-500 text-cocoa-900 font-bold'
                    : 'bg-ivory-100 text-cocoa-600 hover:bg-caramel-200'
                }`}
              >
                {pill.label}
              </button>
            ))}
          </div>

          {/* Sorting */}
          <div className="flex items-center gap-2 w-full md:w-auto justify-end">
            <span className="text-xs text-cocoa-500 font-medium">Sort by:</span>
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="text-xs py-2 px-3 rounded-xl border border-caramel-300 bg-white text-cocoa-700 focus:outline-none focus:border-gold-500 font-medium"
            >
              <option value="featured">✨ Bestsellers First</option>
              <option value="price-low">Price: Low to High</option>
              <option value="price-high">Price: High to Low</option>
              <option value="rating">Highest Rated</option>
            </select>
          </div>

        </div>

        {/* Product Grid */}
        {filteredProducts.length === 0 ? (
          <div className="text-center py-16 bg-white rounded-3xl border border-dashed border-caramel-300 p-8">
            <p className="font-serif text-xl text-cocoa-700 font-semibold">No chocolate matches your search.</p>
            <p className="text-sm text-cocoa-500 mt-2">Try clearing your search query or switching to All Creations.</p>
            <button
              onClick={() => { setSearchQuery(''); setSelectedCategory('all'); setCocoaFilter('all'); }}
              className="mt-4 px-5 py-2 rounded-full bg-cocoa-700 text-gold-300 text-xs font-semibold"
            >
              Reset Filters
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 sm:gap-8">
            {filteredProducts.map((product) => {
              const discountPercent = Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100);
              const isRecentlyAdded = addedItemEffect === product.id;

              return (
                <div
                  key={product.id}
                  onClick={() => onQuickView(product)}
                  className="group bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col border border-caramel-300/60 hover:border-gold-500/60 cursor-pointer"
                >
                  {/* Image Container with Badges */}
                  <div className="relative aspect-square overflow-hidden bg-cocoa-900">
                    <img
                      src={product.image}
                      alt={product.name}
                      className="w-full h-full object-cover object-center group-hover:scale-108 transition-transform duration-500 filter saturate-105"
                      loading="lazy"
                    />

                    {/* Top Badges */}
                    <div className="absolute top-2.5 left-2.5 flex flex-col gap-1.5 items-start">
                      {product.tags.slice(0, 2).map((tag, idx) => (
                        <span
                          key={idx}
                          className="bg-cocoa-900/90 backdrop-blur-sm text-gold-300 text-[10px] font-bold px-2.5 py-0.5 rounded-full border border-gold-500/30 uppercase tracking-wider"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>

                    {/* Discount Badge */}
                    {discountPercent > 0 && (
                      <div className="absolute top-2.5 right-2.5 bg-ruby-600 text-white text-[11px] font-extrabold px-2 py-0.5 rounded-full shadow-md">
                        {discountPercent}% OFF
                      </div>
                    )}

                    {/* Cocoa % Badge */}
                    <div className="absolute bottom-2.5 left-2.5 bg-white/95 backdrop-blur-sm text-cocoa-900 text-[11px] font-bold px-2.5 py-0.5 rounded-md shadow">
                      {product.cocoaPercent}
                    </div>

                    {/* Quick View Hover Icon Button */}
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        onQuickView(product);
                      }}
                      className="absolute bottom-2.5 right-2.5 w-8 h-8 rounded-full bg-white/95 text-cocoa-700 hover:text-gold-600 flex items-center justify-center shadow hover:scale-110 transition-all opacity-90 sm:opacity-0 sm:group-hover:opacity-100"
                      title="Quick View Details"
                    >
                      <Eye className="w-4 h-4" />
                    </button>
                  </div>

                  {/* Product Content */}
                  <div className="p-4 sm:p-5 flex-1 flex flex-col justify-between">
                    <div>
                      {/* Rating & Category */}
                      <div className="flex items-center justify-between text-xs mb-1">
                        <span className="text-[11px] font-medium text-gold-600 uppercase tracking-wider">
                          {product.categoryName}
                        </span>
                        <div className="flex items-center gap-1 text-gold-600 font-semibold">
                          <Star className="w-3.5 h-3.5 fill-gold-500 text-gold-500" />
                          <span>{product.rating}</span>
                          <span className="text-[10px] text-cocoa-400 font-normal">({product.reviewsCount})</span>
                        </div>
                      </div>

                      {/* Product Name */}
                      <h3 className="font-serif font-bold text-base sm:text-lg text-cocoa-700 group-hover:text-gold-600 transition-colors line-clamp-1">
                        {product.name}
                      </h3>

                      {/* Subtitle / Flavor highlights */}
                      <p className="text-xs text-cocoa-500 mt-1 line-clamp-2 leading-relaxed">
                        {product.subtitle}
                      </p>

                      {/* Flavor Notes Tag Cloud */}
                      <div className="flex flex-wrap gap-1 mt-2.5">
                        {product.flavorNotes.map((note, nIdx) => (
                          <span
                            key={nIdx}
                            className="text-[10px] bg-caramel-100 text-cocoa-700 px-2 py-0.5 rounded-full border border-caramel-300/40"
                          >
                            {note}
                          </span>
                        ))}
                      </div>
                    </div>

                    {/* Price & Add to Cart Bar */}
                    <div className="pt-4 mt-3 border-t border-caramel-200 flex items-center justify-between">
                      <div>
                        <div className="flex items-baseline gap-1.5">
                          <span className="font-serif font-bold text-lg text-cocoa-700">₹{product.price}</span>
                          <span className="text-xs text-cocoa-400 line-through">₹{product.originalPrice}</span>
                        </div>
                        <span className="text-[10px] text-cocoa-400 block">{product.weight}</span>
                      </div>

                      <button
                        onClick={(e) => handleAdd(product, e)}
                        className={`px-3.5 py-2 rounded-xl text-xs font-bold transition-all duration-300 flex items-center gap-1.5 shadow-sm ${
                          isRecentlyAdded
                            ? 'bg-emerald-600 text-white scale-105'
                            : 'bg-cocoa-700 text-gold-300 hover:bg-cocoa-800 hover:shadow-md'
                        }`}
                      >
                        {isRecentlyAdded ? (
                          <>
                            <Check className="w-3.5 h-3.5" />
                            <span>Added!</span>
                          </>
                        ) : (
                          <>
                            <ShoppingBag className="w-3.5 h-3.5" />
                            <span>Add</span>
                          </>
                        )}
                      </button>
                    </div>

                  </div>
                </div>
              );
            })}
          </div>
        )}

      </div>
    </section>
  );
}
