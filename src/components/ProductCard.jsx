import { useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { Plus, Minus, Check, ShoppingBag, Eye } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { formatPaise } from '../utils/currency';

export function ProductCard({ product, onInspect }) {
  const { addItem } = useCart();
  const [qty, setQty] = useState(1);
  const [justAdded, setJustAdded] = useState(false);
  const imageRef = useRef(null);

  const handleAdd = (e) => {
    e.stopPropagation();
    if (!product.available) return;
    addItem(product, qty, imageRef.current);
    setJustAdded(true);
    setTimeout(() => setJustAdded(false), 1100);
  };

  return (
    <motion.article
      layout
      initial={{ opacity: 0, y: 18 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.96 }}
      whileHover={{ y: -6 }}
      transition={{ duration: 0.35, ease: 'easeOut' }}
      className={`group relative rounded-3xl overflow-hidden border transition-all duration-300 flex flex-col ${
        product.available
          ? 'bg-gradient-to-b from-[#302018]/65 to-[#17110E]/95 border-[#C6A16B]/20 hover:border-[#C6A16B]/55 hover:shadow-[0_24px_55px_-18px_rgba(198,161,107,0.22)]'
          : 'bg-[#17110E]/80 border-[#302018] opacity-75'
      }`}
    >
      {/* Image Container with subtle 3D tilt hover */}
      <div
        onClick={() => onInspect?.(product)}
        className="relative h-60 overflow-hidden bg-[#120D0B] cursor-pointer"
      >
        <img
          ref={imageRef}
          src={product.image}
          alt={product.name}
          loading="lazy"
          className={`w-full h-full object-cover transition-transform duration-700 ease-out ${
            product.available
              ? 'group-hover:scale-108'
              : 'grayscale-[55%]'
          }`}
        />

        {/* Gradient vignette */}
        <div className="absolute inset-0 bg-gradient-to-t from-[#17110E] via-[#17110E]/20 to-transparent" />

        {/* Category & Status Pills */}
        <div className="absolute top-4 left-4 right-4 flex items-center justify-between gap-2">
          <span className="px-3 py-1 rounded-full bg-[#17110E]/80 backdrop-blur-md border border-[#C6A16B]/30 text-[10px] uppercase tracking-[0.18em] text-[#C6A16B]">
            {product.category}
          </span>

          {!product.available ? (
            <span className="px-3 py-1 rounded-full bg-red-950/90 border border-red-400/35 text-[10px] uppercase tracking-[0.16em] text-red-200">
              Unavailable
            </span>
          ) : product.badge ? (
            <span className="px-3 py-1 rounded-full bg-[#C6A16B] text-[#17110E] text-[10px] font-semibold uppercase tracking-[0.16em]">
              {product.badge}
            </span>
          ) : null}
        </div>

        {/* Inspect overlay trigger */}
        {onInspect && (
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              onInspect(product);
            }}
            aria-label={`View details for ${product.name}`}
            className="absolute bottom-3 right-3 inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[#17110E]/80 backdrop-blur-md border border-[#C6A16B]/30 text-[11px] uppercase tracking-[0.14em] text-[#E9DCC7] opacity-0 group-hover:opacity-100 focus-visible:opacity-100 transition cursor-pointer hover:border-[#C6A16B]"
          >
            <Eye className="w-3.5 h-3.5 text-[#C6A16B]" /> Details
          </button>
        )}
      </div>

      {/* Card Body */}
      <div className="p-5 sm:p-6 flex-1 flex flex-col">
        <div className="flex items-start justify-between gap-3">
          <h3 className="font-display text-xl text-[#FFFFFF] group-hover:text-[#C6A16B] transition">
            {product.name}
          </h3>
          <span className="font-display text-lg text-[#C6A16B] shrink-0">
            {formatPaise(product.pricePaise)}
          </span>
        </div>

        <p className="mt-2.5 text-sm text-[#E9DCC7]/70 leading-relaxed line-clamp-2 flex-1">
          {product.description}
        </p>

        {/* Actions */}
        <div className="mt-5 pt-4 border-t border-[#C6A16B]/12 flex items-center justify-between gap-3">
          {product.available ? (
            <>
              <div className="inline-flex items-center gap-2 rounded-full border border-[#C6A16B]/25 bg-[#17110E]/80 px-2.5 py-1.5">
                <button
                  type="button"
                  onClick={() => setQty((q) => Math.max(1, q - 1))}
                  aria-label="Decrease quantity"
                  className="text-[#E9DCC7]/75 hover:text-[#C6A16B] cursor-pointer"
                >
                  <Minus className="w-3.5 h-3.5" />
                </button>
                <span className="text-xs font-medium text-[#FFFFFF] min-w-[16px] text-center">
                  {qty}
                </span>
                <button
                  type="button"
                  onClick={() => setQty((q) => Math.min(20, q + 1))}
                  aria-label="Increase quantity"
                  className="text-[#E9DCC7]/75 hover:text-[#C6A16B] cursor-pointer"
                >
                  <Plus className="w-3.5 h-3.5" />
                </button>
              </div>

              <button
                type="button"
                onClick={handleAdd}
                className={`flex-1 inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-full text-xs font-semibold uppercase tracking-[0.14em] transition-all duration-300 cursor-pointer ${
                  justAdded
                    ? 'bg-emerald-700/90 text-white border border-emerald-400/50'
                    : 'bg-[#C6A16B] text-[#17110E] hover:bg-[#d8b47f] shadow-[0_8px_24px_-8px_rgba(198,161,107,0.45)]'
                }`}
              >
                {justAdded ? (
                  <>
                    <Check className="w-3.5 h-3.5" /> Added
                  </>
                ) : (
                  <>
                    <ShoppingBag className="w-3.5 h-3.5" /> Add to Cart
                  </>
                )}
              </button>
            </>
          ) : (
            <button
              type="button"
              disabled
              className="w-full py-2.5 rounded-full bg-[#302018]/60 border border-[#C6A16B]/10 text-xs uppercase tracking-[0.16em] text-[#E9DCC7]/45 cursor-not-allowed"
            >
              Currently Unavailable
            </button>
          )}
        </div>
      </div>
    </motion.article>
  );
}
