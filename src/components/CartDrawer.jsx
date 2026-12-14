import { AnimatePresence, motion } from 'framer-motion';
import { X, Plus, Minus, Trash2, ShoppingBag, ArrowRight } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { formatPaise } from '../utils/currency';
import { Button } from './Button';

export function CartDrawer() {
  const {
    items,
    totals,
    fulfillmentType,
    isDrawerOpen,
    closeDrawer,
    incrementQuantity,
    decrementQuantity,
    removeItem,
  } = useCart();
  const navigate = useNavigate();

  const handleCheckout = () => {
    closeDrawer();
    navigate('/checkout');
  };

  const handleViewFullCart = () => {
    closeDrawer();
    navigate('/cart');
  };

  return (
    <AnimatePresence>
      {isDrawerOpen && (
        <div className="fixed inset-0 z-50 flex justify-end" role="dialog" aria-modal="true" aria-label="Shopping Cart">
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={closeDrawer}
            className="fixed inset-0 bg-black/70 backdrop-blur-sm"
          />

          {/* Drawer Panel */}
          <motion.aside
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', damping: 30, stiffness: 280 }}
            className="relative z-10 w-full max-w-md bg-[#17110E] border-l border-[#C6A16B]/25 flex flex-col h-full shadow-2xl"
          >
            {/* Header */}
            <div className="flex items-center justify-between px-6 py-5 border-b border-[#302018]">
              <div>
                <h2 className="font-display text-xl text-[#FFFFFF] tracking-wide">
                  Your Selection
                </h2>
                <p className="text-xs text-[#C6A16B] uppercase tracking-[0.16em] mt-0.5">
                  AARSA Reserve Bag
                </p>
              </div>
              <button
                type="button"
                onClick={closeDrawer}
                aria-label="Close cart drawer"
                className="p-2 rounded-full text-[#E9DCC7]/70 hover:text-[#FFFFFF] hover:bg-[#302018] transition cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Items */}
            <div className="flex-1 overflow-y-auto px-6 py-5 space-y-4">
              {items.length === 0 ? (
                <div className="h-full flex flex-col items-center justify-center text-center py-12">
                  <div className="w-16 h-16 rounded-full bg-[#302018] border border-[#C6A16B]/20 flex items-center justify-center mb-4">
                    <ShoppingBag className="w-7 h-7 text-[#C6A16B]/70" />
                  </div>
                  <p className="font-display text-xl text-[#FFFFFF]">
                    Your cup awaits
                  </p>
                  <p className="mt-2 text-sm text-[#E9DCC7]/65 max-w-xs">
                    Explore our artisanal espresso, signature brews, and patisserie pairings.
                  </p>
                  <Button
                    variant="secondary"
                    size="sm"
                    className="mt-6"
                    onClick={() => {
                      closeDrawer();
                      navigate('/menu');
                    }}
                  >
                    Browse Menu
                  </Button>
                </div>
              ) : (
                items.map((item) => (
                  <div
                    key={item.id}
                    className="flex gap-4 p-3.5 rounded-2xl bg-[#302018]/45 border border-[#C6A16B]/15"
                  >
                    <img
                      src={item.image}
                      alt={item.name}
                      className="w-20 h-20 rounded-xl object-cover shrink-0 bg-[#17110E]"
                    />
                    <div className="flex-1 min-w-0">
                      <div className="flex items-start justify-between gap-2">
                        <div>
                          <p className="font-display text-base text-[#FFFFFF] truncate">
                            {item.name}
                          </p>
                          <p className="text-[11px] uppercase tracking-[0.14em] text-[#C6A16B]/80">
                            {item.category}
                          </p>
                        </div>
                        <button
                          type="button"
                          onClick={() => removeItem(item.id)}
                          aria-label={`Remove ${item.name}`}
                          className="text-[#E9DCC7]/45 hover:text-red-400 transition p-1 cursor-pointer"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>

                      <div className="mt-3 flex items-center justify-between">
                        <div className="inline-flex items-center gap-2 rounded-full border border-[#C6A16B]/25 bg-[#17110E]/80 px-2 py-1">
                          <button
                            type="button"
                            onClick={() => decrementQuantity(item.id)}
                            aria-label={`Decrease quantity of ${item.name}`}
                            className="p-1 text-[#E9DCC7] hover:text-[#C6A16B] cursor-pointer"
                          >
                            <Minus className="w-3 h-3" />
                          </button>
                          <span className="text-xs font-medium text-[#FFFFFF] min-w-[18px] text-center">
                            {item.quantity}
                          </span>
                          <button
                            type="button"
                            onClick={() => incrementQuantity(item.id)}
                            aria-label={`Increase quantity of ${item.name}`}
                            className="p-1 text-[#E9DCC7] hover:text-[#C6A16B] cursor-pointer"
                          >
                            <Plus className="w-3 h-3" />
                          </button>
                        </div>

                        <span className="text-sm font-medium text-[#FFFFFF]">
                          {formatPaise(item.pricePaise * item.quantity)}
                        </span>
                      </div>
                    </div>
                  </div>
                ))
              )}
            </div>

            {/* Footer Totals */}
            {items.length > 0 && (
              <div className="border-t border-[#302018] bg-[#120D0B] px-6 py-5 space-y-4">
                <div className="space-y-1.5 text-sm">
                  <div className="flex justify-between text-[#E9DCC7]/70">
                    <span>Subtotal</span>
                    <span>{formatPaise(totals.subtotalPaise, { showDecimals: true })}</span>
                  </div>
                  <div className="flex justify-between text-[#E9DCC7]/70">
                    <span>Tax (5% GST)</span>
                    <span>{formatPaise(totals.taxPaise, { showDecimals: true })}</span>
                  </div>
                  <div className="flex justify-between text-[#E9DCC7]/70">
                    <span>
                      {fulfillmentType === 'pickup' ? 'Cafe Pickup' : 'Delivery Fee'}
                    </span>
                    <span>
                      {totals.deliveryFeePaise === 0
                        ? 'Complimentary'
                        : formatPaise(totals.deliveryFeePaise, { showDecimals: true })}
                    </span>
                  </div>
                  <div className="pt-2 border-t border-[#302018] flex justify-between text-base font-semibold text-[#FFFFFF]">
                    <span>Estimated Total</span>
                    <span className="text-[#C6A16B]">
                      {formatPaise(totals.totalPaise, { showDecimals: true })}
                    </span>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <Button variant="secondary" size="sm" onClick={handleViewFullCart}>
                    View Cart
                  </Button>
                  <Button variant="primary" size="sm" onClick={handleCheckout}>
                    Checkout <ArrowRight className="w-3.5 h-3.5" />
                  </Button>
                </div>
              </div>
            )}
          </motion.aside>
        </div>
      )}
    </AnimatePresence>
  );
}
