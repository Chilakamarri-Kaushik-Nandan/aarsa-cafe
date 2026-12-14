import { ShoppingBag } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { useCart } from '../context/CartContext';

export function CartIcon({ onClick }) {
  const { itemCount, cartIconRef } = useCart();

  return (
    <button
      ref={cartIconRef}
      type="button"
      onClick={onClick}
      aria-label={`Open shopping cart with ${itemCount} items`}
      className="relative inline-flex items-center justify-center w-10 h-10 rounded-full border border-[#C6A16B]/30 bg-[#302018]/60 text-[#E9DCC7] hover:text-[#FFFFFF] hover:border-[#C6A16B] transition cursor-pointer"
    >
      <ShoppingBag className="w-4 h-4" />
      <AnimatePresence>
        {itemCount > 0 && (
          <motion.span
            key={itemCount}
            initial={{ scale: 0.5, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.5, opacity: 0 }}
            transition={{ type: 'spring', stiffness: 450, damping: 20 }}
            className="absolute -top-1.5 -right-1.5 min-w-[20px] h-5 px-1 rounded-full bg-[#C6A16B] text-[#17110E] text-[10px] font-bold flex items-center justify-center shadow"
          >
            {itemCount}
          </motion.span>
        )}
      </AnimatePresence>
    </button>
  );
}
