import { useMemo, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X } from 'lucide-react';
import { GALLERY_ITEMS } from '../data/products';

const GALLERY_FILTERS = [
  'All',
  'Coffee',
  'Desserts',
  'Cafe Interiors',
  'Brewing Process',
  'Signature Beverages',
];

export function Gallery() {
  const [filter, setFilter] = useState('All');
  const [lightboxItem, setLightboxItem] = useState(null);

  const items = useMemo(() => {
    if (filter === 'All') return GALLERY_ITEMS;
    return GALLERY_ITEMS.filter((item) => item.category === filter);
  }, [filter]);

  return (
    <div className="pt-28 pb-24 bg-[#17110E] min-h-screen">
      <div className="max-w-7xl mx-auto px-6 sm:px-8">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="max-w-2xl"
        >
          <p className="text-xs uppercase tracking-[0.26em] text-[#C6A16B]">
            Editorial Visuals
          </p>
          <h1 className="mt-3 font-display text-4xl sm:text-6xl text-[#FFFFFF]">
            The AARSA Gallery
          </h1>
          <p className="mt-4 text-sm sm:text-base text-[#E9DCC7]/75">
            Intimate frames of molten espresso, hand-laminated pastry, warm
            brass accents, and unhurried architecture.
          </p>
        </motion.div>

        {/* Filter Pills */}
        <div className="mt-10 flex items-center gap-2.5 overflow-x-auto pb-2">
          {GALLERY_FILTERS.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setFilter(cat)}
              className={`px-4 py-2 rounded-full text-xs uppercase tracking-[0.15em] whitespace-nowrap transition cursor-pointer ${
                filter === cat
                  ? 'bg-[#C6A16B] text-[#17110E] font-semibold'
                  : 'bg-[#302018]/50 text-[#E9DCC7]/80 border border-[#C6A16B]/20 hover:border-[#C6A16B]/50'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Editorial Grid */}
        <div className="mt-10 grid grid-cols-1 lg:grid-cols-12 gap-6">
          {items.map((item) => (
            <motion.figure
              key={item.id}
              layout
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              onClick={() => setLightboxItem(item)}
              className={`${
                filter === 'All' ? item.span : 'lg:col-span-6'
              } group relative h-80 sm:h-96 rounded-3xl overflow-hidden border border-[#C6A16B]/20 cursor-pointer bg-[#120D0B]`}
            >
              <img
                src={item.image}
                alt={item.title}
                loading="lazy"
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#17110E]/90 via-[#17110E]/20 to-transparent" />
              <figcaption className="absolute bottom-6 left-6 right-6">
                <span className="text-[10px] uppercase tracking-[0.22em] text-[#C6A16B]">
                  {item.category}
                </span>
                <h2 className="mt-1 font-display text-2xl text-[#FFFFFF]">
                  {item.title}
                </h2>
                <p className="mt-1 text-xs sm:text-sm text-[#E9DCC7]/75">
                  {item.caption}
                </p>
              </figcaption>
            </motion.figure>
          ))}
        </div>
      </div>

      {/* Lightbox */}
      <AnimatePresence>
        {lightboxItem && (
          <div
            role="dialog"
            aria-modal="true"
            aria-label={lightboxItem.title}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-8"
          >
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setLightboxItem(null)}
              className="fixed inset-0 bg-black/85 backdrop-blur-md"
            />
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="relative z-10 max-w-4xl w-full rounded-3xl overflow-hidden border border-[#C6A16B]/30 bg-[#17110E]"
            >
              <button
                type="button"
                onClick={() => setLightboxItem(null)}
                aria-label="Close image preview"
                className="absolute top-4 right-4 z-20 p-2 rounded-full bg-[#17110E]/80 text-[#FFFFFF] hover:text-[#C6A16B] cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
              <img
                src={lightboxItem.image}
                alt={lightboxItem.title}
                className="w-full max-h-[70vh] object-cover"
              />
              <div className="p-6">
                <span className="text-[10px] uppercase tracking-[0.22em] text-[#C6A16B]">
                  {lightboxItem.category}
                </span>
                <h3 className="mt-1 font-display text-2xl text-[#FFFFFF]">
                  {lightboxItem.title}
                </h3>
                <p className="mt-1 text-sm text-[#E9DCC7]/75">
                  {lightboxItem.caption}
                </p>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
