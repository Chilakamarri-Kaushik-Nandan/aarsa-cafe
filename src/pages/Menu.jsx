import { useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Search, X, ShoppingBag, Plus, Minus, Sparkles } from 'lucide-react';
import {
  IS_DEMO_CATALOG,
  PRODUCT_CATEGORIES,
  PRODUCTS,
} from '../data/products';
import { ProductCard } from '../components/ProductCard';
import { useCart } from '../context/CartContext';
import { formatPaise } from '../utils/currency';

export function Menu() {
  const [activeCategory, setActiveCategory] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [inspectedProduct, setInspectedProduct] = useState(null);
  const [modalQty, setModalQty] = useState(1);

  const { addItem } = useCart();

  const filteredProducts = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return PRODUCTS.filter((product) => {
      const matchesCat =
        activeCategory === 'All' || product.category === activeCategory;
      const matchesQuery =
        !q ||
        product.name.toLowerCase().includes(q) ||
        product.description.toLowerCase().includes(q) ||
        product.category.toLowerCase().includes(q);
      return matchesCat && matchesQuery;
    });
  }, [activeCategory, searchQuery]);

  const handleOpenProduct = (product) => {
    setModalQty(1);
    setInspectedProduct(product);
  };

  return (
    <div className="pt-28 pb-24 bg-[#17110E] min-h-screen">
      <div className="max-w-7xl mx-auto px-6 sm:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="flex flex-col lg:flex-row lg:items-end justify-between gap-6"
        >
          <div>
            <p className="text-xs uppercase tracking-[0.26em] text-[#C6A16B]">
              Curated Offerings
            </p>
            <h1 className="mt-3 font-display text-4xl sm:text-6xl text-[#FFFFFF]">
              The AARSA Menu
            </h1>
            <p className="mt-3 text-sm sm:text-base text-[#E9DCC7]/75 max-w-2xl">
              Single-origin espressos, signature chilled infusions, and French-inspired
              patisserie pairings crafted to order.
            </p>
            {IS_DEMO_CATALOG && (
              <p className="mt-3 inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#302018]/70 border border-[#C6A16B]/25 text-[11px] text-[#C6A16B]">
                <Sparkles className="w-3.5 h-3.5" />
                Editable demo menu &amp; pricing — awaiting final cafe confirmation
              </p>
            )}
          </div>

          {/* Search Input */}
          <div className="relative w-full lg:w-80">
            <Search className="w-4 h-4 text-[#C6A16B]/70 absolute left-4 top-1/2 -translate-y-1/2" />
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search coffee, desserts..."
              aria-label="Search menu products"
              className="w-full pl-11 pr-10 py-3 rounded-full bg-[#302018]/60 border border-[#C6A16B]/25 text-sm text-[#FFFFFF] placeholder:text-[#E9DCC7]/40 focus:border-[#C6A16B] focus:outline-none"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => setSearchQuery('')}
                aria-label="Clear search"
                className="absolute right-3.5 top-1/2 -translate-y-1/2 text-[#E9DCC7]/50 hover:text-[#FFFFFF] cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            )}
          </div>
        </motion.div>

        {/* Animated Category Filters */}
        <div
          role="tablist"
          aria-label="Product categories"
          className="mt-10 flex items-center gap-2.5 overflow-x-auto pb-3"
        >
          {PRODUCT_CATEGORIES.map((category) => {
            const active = activeCategory === category;
            return (
              <button
                key={category}
                role="tab"
                aria-selected={active}
                type="button"
                onClick={() => setActiveCategory(category)}
                className={`relative px-4 py-2 rounded-full text-xs uppercase tracking-[0.15em] whitespace-nowrap transition cursor-pointer ${
                  active
                    ? 'text-[#17110E] font-semibold'
                    : 'text-[#E9DCC7]/75 border border-[#C6A16B]/20 bg-[#302018]/40 hover:border-[#C6A16B]/50 hover:text-[#FFFFFF]'
                }`}
              >
                {active && (
                  <motion.span
                    layoutId="menu-category-pill"
                    transition={{ type: 'spring', stiffness: 360, damping: 28 }}
                    className="absolute inset-0 rounded-full bg-[#C6A16B] -z-0"
                  />
                )}
                <span className="relative z-10">{category}</span>
              </button>
            );
          })}
        </div>

        {/* Product Grid */}
        {filteredProducts.length === 0 ? (
          <div className="mt-16 py-16 text-center rounded-3xl border border-[#C6A16B]/20 bg-[#302018]/25 px-6">
            <p className="font-display text-2xl text-[#FFFFFF]">
              No matching creations found
            </p>
            <p className="mt-2 text-sm text-[#E9DCC7]/70">
              Try clearing your search or selecting another category.
            </p>
            <button
              type="button"
              onClick={() => {
                setActiveCategory('All');
                setSearchQuery('');
              }}
              className="mt-5 px-5 py-2 rounded-full border border-[#C6A16B]/40 text-xs uppercase tracking-[0.16em] text-[#C6A16B] hover:bg-[#C6A16B] hover:text-[#17110E] transition cursor-pointer"
            >
              Reset Filters
            </button>
          </div>
        ) : (
          <motion.div
            layout
            className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-7"
          >
            <AnimatePresence mode="popLayout">
              {filteredProducts.map((product) => (
                <ProductCard
                  key={product.id}
                  product={product}
                  onInspect={handleOpenProduct}
                />
              ))}
            </AnimatePresence>
          </motion.div>
        )}
      </div>

      {/* Product Detail Modal */}
      <AnimatePresence>
        {inspectedProduct && (
          <div
            role="dialog"
            aria-modal="true"
            aria-label={inspectedProduct.name}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6"
          >
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setInspectedProduct(null)}
              className="fixed inset-0 bg-black/75 backdrop-blur-sm"
            />
            <motion.div
              initial={{ opacity: 0, scale: 0.94, y: 16 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.94, y: 16 }}
              className="relative z-10 max-w-2xl w-full rounded-3xl overflow-hidden bg-[#17110E] border border-[#C6A16B]/35 shadow-2xl grid grid-cols-1 md:grid-cols-2"
            >
              <div className="relative h-64 md:h-auto bg-[#120D0B]">
                <img
                  src={inspectedProduct.image}
                  alt={inspectedProduct.name}
                  className="w-full h-full object-cover"
                />
              </div>

              <div className="p-6 sm:p-8 flex flex-col justify-between">
                <div>
                  <div className="flex items-start justify-between gap-2">
                    <span className="text-[10px] uppercase tracking-[0.2em] text-[#C6A16B]">
                      {inspectedProduct.category}
                    </span>
                    <button
                      type="button"
                      onClick={() => setInspectedProduct(null)}
                      aria-label="Close product details"
                      className="p-1.5 rounded-full text-[#E9DCC7]/60 hover:text-[#FFFFFF] hover:bg-[#302018] cursor-pointer"
                    >
                      <X className="w-4 h-4" />
                    </button>
                  </div>

                  <h2 className="mt-2 font-display text-2xl sm:text-3xl text-[#FFFFFF]">
                    {inspectedProduct.name}
                  </h2>
                  <p className="mt-1 font-display text-xl text-[#C6A16B]">
                    {formatPaise(inspectedProduct.pricePaise)}
                  </p>
                  <p className="mt-4 text-sm text-[#E9DCC7]/80 leading-relaxed">
                    {inspectedProduct.description}
                  </p>

                  {inspectedProduct.origin && (
                    <p className="mt-4 text-xs text-[#E9DCC7]/60">
                      <span className="text-[#C6A16B] uppercase tracking-[0.14em]">
                        Provenance:
                      </span>{' '}
                      {inspectedProduct.origin}
                    </p>
                  )}

                  {inspectedProduct.notes?.length > 0 && (
                    <div className="mt-4 flex flex-wrap gap-2">
                      {inspectedProduct.notes.map((note) => (
                        <span
                          key={note}
                          className="px-2.5 py-1 rounded-full bg-[#302018]/70 border border-[#C6A16B]/20 text-[11px] text-[#E9DCC7]/85"
                        >
                          {note}
                        </span>
                      ))}
                    </div>
                  )}
                </div>

                <div className="mt-6 pt-5 border-t border-[#302018]">
                  {inspectedProduct.available ? (
                    <div className="flex items-center gap-3">
                      <div className="inline-flex items-center gap-2 rounded-full border border-[#C6A16B]/25 bg-[#302018]/50 px-3 py-2">
                        <button
                          type="button"
                          onClick={() => setModalQty((q) => Math.max(1, q - 1))}
                          aria-label="Decrease quantity"
                          className="text-[#E9DCC7] hover:text-[#C6A16B] cursor-pointer"
                        >
                          <Minus className="w-3.5 h-3.5" />
                        </button>
                        <span className="text-xs font-medium text-[#FFFFFF] min-w-[18px] text-center">
                          {modalQty}
                        </span>
                        <button
                          type="button"
                          onClick={() => setModalQty((q) => Math.min(20, q + 1))}
                          aria-label="Increase quantity"
                          className="text-[#E9DCC7] hover:text-[#C6A16B] cursor-pointer"
                        >
                          <Plus className="w-3.5 h-3.5" />
                        </button>
                      </div>

                      <button
                        type="button"
                        onClick={() => {
                          addItem(inspectedProduct, modalQty);
                          setInspectedProduct(null);
                        }}
                        className="flex-1 inline-flex items-center justify-center gap-2 py-3 px-5 rounded-full bg-[#C6A16B] text-[#17110E] text-xs font-semibold uppercase tracking-[0.15em] hover:bg-[#d8b47f] transition cursor-pointer"
                      >
                        <ShoppingBag className="w-4 h-4" /> Add to Cart
                      </button>
                    </div>
                  ) : (
                    <div className="p-3 rounded-xl bg-red-950/40 border border-red-400/30 text-center text-xs text-red-200 uppercase tracking-[0.16em]">
                      Currently Unavailable (Seasonal Demo Item)
                    </div>
                  )}
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
