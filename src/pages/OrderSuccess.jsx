import { useMemo } from 'react';
import { useLocation } from 'react-router-dom';
import { motion } from 'framer-motion';
import { CheckCircle2, Coffee, ArrowRight } from 'lucide-react';
import { formatPaise } from '../utils/currency';
import { Button } from '../components/Button';

export function OrderSuccess() {
  const location = useLocation();

  const order = useMemo(() => {
    if (location.state?.order) return location.state.order;
    try {
      const saved = sessionStorage.getItem('aarsa_last_demo_order');
      return saved ? JSON.parse(saved) : null;
    } catch {
      return null;
    }
  }, [location.state]);

  return (
    <div className="pt-28 pb-24 px-6 bg-[#17110E] min-h-screen flex items-center justify-center">
      <motion.div
        initial={{ opacity: 0, scale: 0.96, y: 16 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="w-full max-w-2xl glass-panel rounded-3xl p-8 sm:p-11"
      >
        <div className="text-center">
          <div className="w-16 h-16 rounded-full bg-emerald-950/70 border border-emerald-400/40 flex items-center justify-center mx-auto">
            <CheckCircle2 className="w-8 h-8 text-emerald-400" />
          </div>

          <span className="mt-5 inline-block text-xs uppercase tracking-[0.22em] text-[#C6A16B]">
            Simulated Demo Order Confirmed
          </span>
          <h1 className="mt-2 font-display text-3xl sm:text-5xl text-[#FFFFFF]">
            Your Story Is Brewing
          </h1>
          <p className="mt-3 text-sm text-[#E9DCC7]/75">
            Thank you for experiencing AARSA. No real payment was charged.
          </p>
        </div>

        {order ? (
          <div className="mt-8 rounded-2xl bg-[#17110E]/85 border border-[#C6A16B]/20 p-6 space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2 pb-4 border-b border-[#302018]">
              <div>
                <p className="text-[10px] uppercase tracking-[0.2em] text-[#C6A16B]">
                  Demo Reference
                </p>
                <p className="font-display text-xl text-[#FFFFFF]">
                  {order.orderReference}
                </p>
              </div>
              <div className="text-right">
                <p className="text-[10px] uppercase tracking-[0.2em] text-[#E9DCC7]/60">
                  Fulfillment
                </p>
                <p className="text-sm text-[#FFFFFF] capitalize">
                  {order.fulfillmentType}
                </p>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs text-[#E9DCC7]/80">
              <div>
                <span className="text-[#C6A16B]">Guest:</span>{' '}
                {order.customerName}
              </div>
              <div>
                <span className="text-[#C6A16B]">Payment:</span>{' '}
                {order.paymentMethod}
              </div>
              <div className="sm:col-span-2">
                <span className="text-[#C6A16B]">Destination:</span>{' '}
                {order.deliveryAddress}
              </div>
            </div>

            <div className="pt-3 border-t border-[#302018] space-y-2 text-sm">
              {order.items?.map((item) => (
                <div
                  key={item.id}
                  className="flex justify-between text-[#E9DCC7]/85"
                >
                  <span>
                    {item.name} ×{item.quantity}
                  </span>
                  <span>{formatPaise(item.pricePaise * item.quantity)}</span>
                </div>
              ))}
              <div className="pt-3 border-t border-[#302018] flex justify-between text-base font-semibold text-[#FFFFFF]">
                <span>Total Simulated</span>
                <span className="text-[#C6A16B]">
                  {formatPaise(order.totals?.totalPaise || 0, {
                    showDecimals: true,
                  })}
                </span>
              </div>
            </div>
          </div>
        ) : (
          <div className="mt-8 p-6 rounded-2xl bg-[#17110E]/80 border border-[#C6A16B]/20 text-center text-sm text-[#E9DCC7]/75">
            <Coffee className="w-6 h-6 text-[#C6A16B] mx-auto mb-2" />
            Your demo order has been recorded.
          </div>
        )}

        <div className="mt-8 flex flex-wrap justify-center gap-4">
          <Button to="/menu" variant="primary">
            Order Again <ArrowRight className="w-4 h-4" />
          </Button>
          <Button to="/" variant="secondary">
            Return Home
          </Button>
        </div>
      </motion.div>
    </div>
  );
}
