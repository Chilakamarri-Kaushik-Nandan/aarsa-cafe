import { AnimatePresence, motion } from 'framer-motion';
import { Check, ShoppingBag, X } from 'lucide-react';
import { useCart } from '../context/CartContext';

export function CartFeedbackOverlays() {
  const { toast, dismissToast, flyingItem, openDrawer } = useCart();

  return (
    <>
      {/* Flying Product-to-Cart Animation */}
      <AnimatePresence>
        {flyingItem && (
          <motion.div
            key={flyingItem.id}
            initial={{
              x: flyingItem.fromX - 24,
              y: flyingItem.fromY - 24,
              scale: 1,
              opacity: 1,
            }}
            animate={{
              x: flyingItem.toX - 18,
              y: flyingItem.toY - 18,
              scale: 0.35,
              opacity: 0.25,
            }}
            exit={{ opacity: 0, scale: 0.1 }}
            transition={{ duration: 0.68, ease: [0.22, 1, 0.36, 1] }}
            className="fixed top-0 left-0 z-[70] pointer-events-none w-12 h-12 rounded-full overflow-hidden border-2 border-[#C6A16B] shadow-[0_0_24px_rgba(198,161,107,0.75)] bg-[#17110E]"
          >
            <img
              src={flyingItem.image}
              alt=""
              className="w-full h-full object-cover"
            />
          </motion.div>
        )}
      </AnimatePresence>

      {/* Elegant Toast Notification */}
      <div className="fixed bottom-6 right-6 z-50 pointer-events-none max-w-sm w-[calc(100vw-3rem)] sm:w-auto">
        <AnimatePresence>
          {toast && (
            <motion.div
              key={toast.id}
              initial={{ opacity: 0, y: 20, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 12, scale: 0.96 }}
              transition={{ duration: 0.25 }}
              role="status"
              aria-live="polite"
              className="pointer-events-auto flex items-center gap-3.5 px-4 py-3.5 rounded-2xl bg-[#1E1511]/95 backdrop-blur-xl border border-[#C6A16B]/40 shadow-[0_18px_50px_rgba(0,0,0,0.65)]"
            >
              <div className="w-9 h-9 rounded-full bg-[#C6A16B]/20 border border-[#C6A16B]/40 flex items-center justify-center shrink-0">
                <Check className="w-4 h-4 text-[#C6A16B]" />
              </div>

              <div className="min-w-0 flex-1">
                <p className="text-xs uppercase tracking-[0.14em] text-[#C6A16B]">
                  {toast.message}
                </p>
                <p className="text-sm font-medium text-[#FFFFFF] truncate">
                  {toast.productName}
                </p>
              </div>

              <button
                type="button"
                onClick={() => {
                  dismissToast();
                  openDrawer();
                }}
                className="inline-flex items-center gap-1 px-3 py-1.5 rounded-full bg-[#C6A16B] text-[#17110E] text-[10px] font-semibold uppercase tracking-[0.14em] hover:bg-[#d8b47f] transition cursor-pointer shrink-0"
              >
                <ShoppingBag className="w-3 h-3" /> Bag
              </button>

              <button
                type="button"
                onClick={dismissToast}
                aria-label="Dismiss notification"
                className="text-[#E9DCC7]/50 hover:text-[#FFFFFF] p-1 cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </>
  );
}
