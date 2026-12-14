import { Link, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  Plus,
  Minus,
  Trash2,
  ShoppingBag,
  ArrowRight,
  Truck,
  Store,
} from 'lucide-react';
import { useCart } from '../context/CartContext';
import {
  formatPaise,
  FREE_DELIVERY_THRESHOLD_PAISE,
} from '../utils/currency';
import { Button } from '../components/Button';

export function Cart() {
  const {
    items,
    totals,
    fulfillmentType,
    setFulfillmentType,
    incrementQuantity,
    decrementQuantity,
    removeItem,
    clearCart,
  } = useCart();
  const navigate = useNavigate();

  const remainingForFreeDeliveryPaise = Math.max(
    0,
    FREE_DELIVERY_THRESHOLD_PAISE - totals.subtotalPaise
  );

  return (
    <div className="pt-28 pb-24 bg-[#17110E] min-h-screen">
      <div className="max-w-6xl mx-auto px-6 sm:px-8">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          className="flex flex-wrap items-end justify-between gap-4"
        >
          <div>
            <p className="text-xs uppercase tracking-[0.26em] text-[#C6A16B]">
              Order Review
            </p>
            <h1 className="mt-3 font-display text-4xl sm:text-5xl text-[#FFFFFF]">
              Shopping Bag
            </h1>
          </div>
          {items.length > 0 && (
            <button
              type="button"
              onClick={clearCart}
              className="text-xs uppercase tracking-[0.16em] text-[#E9DCC7]/60 hover:text-red-400 transition cursor-pointer"
            >
              Clear Bag
            </button>
          )}
        </motion.div>

        {items.length === 0 ? (
          <div className="mt-14 rounded-3xl glass-panel p-12 text-center">
            <div className="w-16 h-16 rounded-full bg-[#302018] border border-[#C6A16B]/25 flex items-center justify-center mx-auto mb-5">
              <ShoppingBag className="w-7 h-7 text-[#C6A16B]" />
            </div>
            <h2 className="font-display text-2xl text-[#FFFFFF]">
              Your AARSA bag is empty
            </h2>
            <p className="mt-2 text-sm text-[#E9DCC7]/70 max-w-md mx-auto">
              Discover our handcrafted espressos, cold coffees, and freshly
              baked patisserie items.
            </p>
            <Button to="/menu" variant="primary" className="mt-7">
              Explore Menu <ArrowRight className="w-4 h-4" />
            </Button>
          </div>
        ) : (
          <div className="mt-10 grid grid-cols-1 lg:grid-cols-12 gap-8">
            {/* Items Column */}
            <div className="lg:col-span-7 space-y-4">
              {items.map((item) => (
                <div
                  key={item.id}
                  className="flex flex-col sm:flex-row sm:items-center gap-5 p-5 rounded-3xl bg-[#302018]/45 border border-[#C6A16B]/20"
                >
                  <img
                    src={item.image}
                    alt={item.name}
                    className="w-full sm:w-24 h-40 sm:h-24 rounded-2xl object-cover shrink-0"
                  />
                  <div className="flex-1 min-w-0">
                    <span className="text-[10px] uppercase tracking-[0.18em] text-[#C6A16B]">
                      {item.category}
                    </span>
                    <h2 className="font-display text-xl text-[#FFFFFF] mt-0.5">
                      {item.name}
                    </h2>
                    <p className="text-xs text-[#E9DCC7]/65 mt-1">
                      Unit price: {formatPaise(item.pricePaise)}
                    </p>
                  </div>

                  <div className="flex items-center justify-between sm:justify-end gap-5">
                    <div className="inline-flex items-center gap-2.5 rounded-full border border-[#C6A16B]/30 bg-[#17110E] px-3 py-1.5">
                      <button
                        type="button"
                        onClick={() => decrementQuantity(item.id)}
                        aria-label={`Decrease ${item.name} quantity`}
                        className="text-[#E9DCC7] hover:text-[#C6A16B] cursor-pointer"
                      >
                        <Minus className="w-3.5 h-3.5" />
                      </button>
                      <span className="text-sm font-medium text-[#FFFFFF] min-w-[20px] text-center">
                        {item.quantity}
                      </span>
                      <button
                        type="button"
                        onClick={() => incrementQuantity(item.id)}
                        aria-label={`Increase ${item.name} quantity`}
                        className="text-[#E9DCC7] hover:text-[#C6A16B] cursor-pointer"
                      >
                        <Plus className="w-3.5 h-3.5" />
                      </button>
                    </div>

                    <p className="font-display text-lg text-[#FFFFFF] min-w-[70px] text-right">
                      {formatPaise(item.pricePaise * item.quantity)}
                    </p>

                    <button
                      type="button"
                      onClick={() => removeItem(item.id)}
                      aria-label={`Remove ${item.name}`}
                      className="text-[#E9DCC7]/50 hover:text-red-400 p-1.5 cursor-pointer"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              ))}
            </div>

            {/* Summary Column */}
            <div className="lg:col-span-5">
              <div className="glass-panel rounded-3xl p-6 sm:p-8 sticky top-28">
                <h2 className="font-display text-2xl text-[#FFFFFF]">
                  Order Summary
                </h2>

                {/* Fulfillment toggle */}
                <div className="mt-5 grid grid-cols-2 gap-3">
                  <button
                    type="button"
                    onClick={() => setFulfillmentType('delivery')}
                    className={`flex items-center justify-center gap-2 py-2.5 px-3 rounded-xl border text-xs uppercase tracking-[0.14em] transition cursor-pointer ${
                      fulfillmentType === 'delivery'
                        ? 'bg-[#C6A16B] text-[#17110E] border-[#C6A16B] font-semibold'
                        : 'bg-[#17110E]/70 text-[#E9DCC7] border-[#C6A16B]/25'
                    }`}
                  >
                    <Truck className="w-3.5 h-3.5" /> Delivery
                  </button>
                  <button
                    type="button"
                    onClick={() => setFulfillmentType('pickup')}
                    className={`flex items-center justify-center gap-2 py-2.5 px-3 rounded-xl border text-xs uppercase tracking-[0.14em] transition cursor-pointer ${
                      fulfillmentType === 'pickup'
                        ? 'bg-[#C6A16B] text-[#17110E] border-[#C6A16B] font-semibold'
                        : 'bg-[#17110E]/70 text-[#E9DCC7] border-[#C6A16B]/25'
                    }`}
                  >
                    <Store className="w-3.5 h-3.5" /> Cafe Pickup
                  </button>
                </div>

                {fulfillmentType === 'delivery' &&
                  remainingForFreeDeliveryPaise > 0 && (
                    <p className="mt-4 text-xs text-[#C6A16B] bg-[#302018]/60 border border-[#C6A16B]/20 rounded-xl px-3.5 py-2.5">
                      Add{' '}
                      <strong>
                        {formatPaise(remainingForFreeDeliveryPaise)}
                      </strong>{' '}
                      more for complimentary delivery.
                    </p>
                  )}

                <div className="mt-6 space-y-3 text-sm">
                  <div className="flex justify-between text-[#E9DCC7]/75">
                    <span>Subtotal</span>
                    <span>
                      {formatPaise(totals.subtotalPaise, { showDecimals: true })}
                    </span>
                  </div>
                  <div className="flex justify-between text-[#E9DCC7]/75">
                    <span>Tax (5% GST)</span>
                    <span>
                      {formatPaise(totals.taxPaise, { showDecimals: true })}
                    </span>
                  </div>
                  <div className="flex justify-between text-[#E9DCC7]/75">
                    <span>
                      {fulfillmentType === 'pickup'
                        ? 'Cafe Pickup'
                        : 'Delivery Fee'}
                    </span>
                    <span>
                      {totals.deliveryFeePaise === 0
                        ? 'Complimentary'
                        : formatPaise(totals.deliveryFeePaise, {
                            showDecimals: true,
                          })}
                    </span>
                  </div>

                  <div className="pt-4 border-t border-[#C6A16B]/20 flex justify-between text-lg font-semibold text-[#FFFFFF]">
                    <span>Total</span>
                    <span className="text-[#C6A16B]">
                      {formatPaise(totals.totalPaise, { showDecimals: true })}
                    </span>
                  </div>
                </div>

                <Button
                  type="button"
                  variant="primary"
                  className="w-full mt-7"
                  onClick={() => navigate('/checkout')}
                >
                  Proceed to Checkout <ArrowRight className="w-4 h-4" />
                </Button>

                <Link
                  to="/menu"
                  className="block text-center mt-4 text-xs uppercase tracking-[0.16em] text-[#E9DCC7]/65 hover:text-[#C6A16B]"
                >
                  Continue Exploring Menu
                </Link>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
