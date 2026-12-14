import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  Truck,
  Store,
  Wallet,
  CreditCard,
  Smartphone,
  ShieldCheck,
  ArrowRight,
  AlertCircle,
} from 'lucide-react';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';
import { formatPaise } from '../utils/currency';
import { Button } from '../components/Button';

const PAYMENT_OPTIONS = [
  {
    id: 'upi-demo',
    label: 'UPI / QR (Demo Simulation)',
    icon: Smartphone,
    description: 'Simulated instant confirmation—no live UPI charge.',
  },
  {
    id: 'card-demo',
    label: 'Card Checkout (Demo Simulation)',
    icon: CreditCard,
    description: 'Demo mode only—no real card credentials collected.',
  },
  {
    id: 'pay-at-cafe',
    label: 'Pay on Pickup / Delivery',
    icon: Wallet,
    description: 'Settle with our barista or courier upon arrival.',
  },
];

export function Checkout() {
  const {
    items,
    totals,
    fulfillmentType,
    setFulfillmentType,
    clearCart,
  } = useCart();
  const { user } = useAuth();
  const navigate = useNavigate();

  const [customerName, setCustomerName] = useState(user?.name || '');
  const [email, setEmail] = useState(user?.email || '');
  const [phone, setPhone] = useState('');
  const [address, setAddress] = useState('');
  const [city, setCity] = useState('');
  const [notes, setNotes] = useState('');
  const [paymentMethod, setPaymentMethod] = useState('upi-demo');
  const [error, setError] = useState('');
  const [placing, setPlacing] = useState(false);

  if (items.length === 0) {
    return (
      <div className="pt-32 pb-24 px-6 bg-[#17110E] min-h-screen flex items-center justify-center">
        <div className="glass-panel rounded-3xl p-10 max-w-md text-center">
          <h1 className="font-display text-3xl text-[#FFFFFF]">
            Your Bag Is Empty
          </h1>
          <p className="mt-3 text-sm text-[#E9DCC7]/70">
            Add coffee or patisserie selections before proceeding to checkout.
          </p>
          <Button to="/menu" variant="primary" className="mt-6">
            Explore Menu
          </Button>
        </div>
      </div>
    );
  }

  const handlePlaceOrder = (e) => {
    e.preventDefault();
    setError('');

    if (customerName.trim().length < 2) {
      setError('Please provide your full name.');
      return;
    }
    if (!email.includes('@')) {
      setError('Please provide a valid email address.');
      return;
    }
    if (phone.replace(/\D/g, '').length < 8) {
      setError('Please enter a valid phone number.');
      return;
    }
    if (fulfillmentType === 'delivery' && address.trim().length < 6) {
      setError('Please enter a complete delivery address.');
      return;
    }

    setPlacing(true);

    const orderSnapshot = {
      orderReference: `AARSA-${Date.now().toString(36).toUpperCase().slice(-6)}`,
      placedAt: new Date().toISOString(),
      customerName: customerName.trim(),
      email: email.trim(),
      phone: phone.trim(),
      fulfillmentType,
      deliveryAddress:
        fulfillmentType === 'delivery'
          ? `${address.trim()}${city.trim() ? `, ${city.trim()}` : ''}`
          : 'Cafe Bar Pickup',
      paymentMethod:
        PAYMENT_OPTIONS.find((p) => p.id === paymentMethod)?.label ||
        paymentMethod,
      items: items.map((i) => ({ ...i })),
      totals: { ...totals },
      notes: notes.trim(),
      isDemoOrder: true,
    };

    try {
      sessionStorage.setItem(
        'aarsa_last_demo_order',
        JSON.stringify(orderSnapshot)
      );
    } catch {
      // ignore session storage errors
    }

    clearCart();
    navigate('/order-success', {
      replace: true,
      state: { order: orderSnapshot },
    });
  };

  return (
    <div className="pt-28 pb-24 bg-[#17110E] min-h-screen">
      <div className="max-w-7xl mx-auto px-6 sm:px-8">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <span className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#C6A16B]/15 border border-[#C6A16B]/30 text-[10px] uppercase tracking-[0.2em] text-[#C6A16B]">
            <ShieldCheck className="w-3.5 h-3.5" /> Simulated Demo Checkout
          </span>
          <h1 className="mt-4 font-display text-4xl sm:text-5xl text-[#FFFFFF]">
            Complete Your Order
          </h1>
          <p className="mt-2 text-sm text-[#E9DCC7]/70">
            Demo mode: no real payment is processed and no card numbers are collected.
          </p>
        </motion.div>

        <form
          onSubmit={handlePlaceOrder}
          className="mt-10 grid grid-cols-1 lg:grid-cols-12 gap-8"
          noValidate
        >
          {/* Left Form */}
          <div className="lg:col-span-7 space-y-6">
            {error && (
              <div
                role="alert"
                className="flex items-center gap-2.5 p-4 rounded-2xl bg-red-950/60 border border-red-400/35 text-sm text-red-200"
              >
                <AlertCircle className="w-4 h-4 shrink-0" />
                {error}
              </div>
            )}

            {/* Fulfillment */}
            <div className="glass-panel rounded-3xl p-6 sm:p-8">
              <h2 className="font-display text-2xl text-[#FFFFFF]">
                1. Fulfillment Option
              </h2>
              <div className="mt-4 grid grid-cols-1 sm:grid-cols-2 gap-4">
                <button
                  type="button"
                  onClick={() => setFulfillmentType('delivery')}
                  className={`flex items-start gap-3 p-4 rounded-2xl border text-left transition cursor-pointer ${
                    fulfillmentType === 'delivery'
                      ? 'bg-[#302018] border-[#C6A16B] text-[#FFFFFF]'
                      : 'bg-[#17110E]/70 border-[#C6A16B]/20 text-[#E9DCC7]/75'
                  }`}
                >
                  <Truck className="w-5 h-5 text-[#C6A16B] shrink-0 mt-0.5" />
                  <div>
                    <p className="text-sm font-semibold">Courier Delivery</p>
                    <p className="text-xs text-[#E9DCC7]/65 mt-0.5">
                      Insulated craft packaging to your door
                    </p>
                  </div>
                </button>

                <button
                  type="button"
                  onClick={() => setFulfillmentType('pickup')}
                  className={`flex items-start gap-3 p-4 rounded-2xl border text-left transition cursor-pointer ${
                    fulfillmentType === 'pickup'
                      ? 'bg-[#302018] border-[#C6A16B] text-[#FFFFFF]'
                      : 'bg-[#17110E]/70 border-[#C6A16B]/20 text-[#E9DCC7]/75'
                  }`}
                >
                  <Store className="w-5 h-5 text-[#C6A16B] shrink-0 mt-0.5" />
                  <div>
                    <p className="text-sm font-semibold">Cafe Bar Pickup</p>
                    <p className="text-xs text-[#E9DCC7]/65 mt-0.5">
                      Freshly pulled right when you arrive
                    </p>
                  </div>
                </button>
              </div>
            </div>

            {/* Customer Details */}
            <div className="glass-panel rounded-3xl p-6 sm:p-8 space-y-4">
              <h2 className="font-display text-2xl text-[#FFFFFF]">
                2. Guest Details
              </h2>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label
                    htmlFor="chk-name"
                    className="block text-xs uppercase tracking-[0.16em] text-[#E9DCC7]/75 mb-2"
                  >
                    Customer Name
                  </label>
                  <input
                    id="chk-name"
                    type="text"
                    required
                    value={customerName}
                    onChange={(e) => setCustomerName(e.target.value)}
                    className="w-full px-4 py-3 rounded-xl bg-[#17110E]/85 border border-[#C6A16B]/25 text-sm text-[#FFFFFF] focus:border-[#C6A16B] focus:outline-none"
                  />
                </div>

                <div>
                  <label
                    htmlFor="chk-phone"
                    className="block text-xs uppercase tracking-[0.16em] text-[#E9DCC7]/75 mb-2"
                  >
                    Phone Number
                  </label>
                  <input
                    id="chk-phone"
                    type="tel"
                    required
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="+91 98XXX XXXXX"
                    className="w-full px-4 py-3 rounded-xl bg-[#17110E]/85 border border-[#C6A16B]/25 text-sm text-[#FFFFFF] placeholder:text-[#E9DCC7]/35 focus:border-[#C6A16B] focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="chk-email"
                  className="block text-xs uppercase tracking-[0.16em] text-[#E9DCC7]/75 mb-2"
                >
                  Email Address
                </label>
                <input
                  id="chk-email"
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full px-4 py-3 rounded-xl bg-[#17110E]/85 border border-[#C6A16B]/25 text-sm text-[#FFFFFF] focus:border-[#C6A16B] focus:outline-none"
                />
              </div>

              {fulfillmentType === 'delivery' && (
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-2">
                  <div className="sm:col-span-2">
                    <label
                      htmlFor="chk-address"
                      className="block text-xs uppercase tracking-[0.16em] text-[#E9DCC7]/75 mb-2"
                    >
                      Delivery Address
                    </label>
                    <input
                      id="chk-address"
                      type="text"
                      required
                      value={address}
                      onChange={(e) => setAddress(e.target.value)}
                      placeholder="Apartment, Street, Landmark"
                      className="w-full px-4 py-3 rounded-xl bg-[#17110E]/85 border border-[#C6A16B]/25 text-sm text-[#FFFFFF] placeholder:text-[#E9DCC7]/35 focus:border-[#C6A16B] focus:outline-none"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="chk-city"
                      className="block text-xs uppercase tracking-[0.16em] text-[#E9DCC7]/75 mb-2"
                    >
                      City / PIN
                    </label>
                    <input
                      id="chk-city"
                      type="text"
                      value={city}
                      onChange={(e) => setCity(e.target.value)}
                      placeholder="City"
                      className="w-full px-4 py-3 rounded-xl bg-[#17110E]/85 border border-[#C6A16B]/25 text-sm text-[#FFFFFF] placeholder:text-[#E9DCC7]/35 focus:border-[#C6A16B] focus:outline-none"
                    />
                  </div>
                </div>
              )}

              <div>
                <label
                  htmlFor="chk-notes"
                  className="block text-xs uppercase tracking-[0.16em] text-[#E9DCC7]/75 mb-2"
                >
                  Barista Notes (Optional)
                </label>
                <input
                  id="chk-notes"
                  type="text"
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  placeholder="Oat milk preference, extra hot, etc."
                  className="w-full px-4 py-3 rounded-xl bg-[#17110E]/85 border border-[#C6A16B]/25 text-sm text-[#FFFFFF] placeholder:text-[#E9DCC7]/35 focus:border-[#C6A16B] focus:outline-none"
                />
              </div>
            </div>

            {/* Payment Selection */}
            <div className="glass-panel rounded-3xl p-6 sm:p-8 space-y-4">
              <h2 className="font-display text-2xl text-[#FFFFFF]">
                3. Payment Method (Demo)
              </h2>
              <div className="space-y-3">
                {PAYMENT_OPTIONS.map((opt) => {
                  const Icon = opt.icon;
                  const selected = paymentMethod === opt.id;
                  return (
                    <label
                      key={opt.id}
                      className={`flex items-start gap-3.5 p-4 rounded-2xl border cursor-pointer transition ${
                        selected
                          ? 'bg-[#302018] border-[#C6A16B]'
                          : 'bg-[#17110E]/70 border-[#C6A16B]/20'
                      }`}
                    >
                      <input
                        type="radio"
                        name="paymentMethod"
                        value={opt.id}
                        checked={selected}
                        onChange={() => setPaymentMethod(opt.id)}
                        className="mt-1 accent-[#C6A16B]"
                      />
                      <Icon className="w-5 h-5 text-[#C6A16B] shrink-0 mt-0.5" />
                      <div>
                        <p className="text-sm font-medium text-[#FFFFFF]">
                          {opt.label}
                        </p>
                        <p className="text-xs text-[#E9DCC7]/65 mt-0.5">
                          {opt.description}
                        </p>
                      </div>
                    </label>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Right Summary */}
          <div className="lg:col-span-5">
            <div className="glass-panel rounded-3xl p-6 sm:p-8 sticky top-28">
              <h2 className="font-display text-2xl text-[#FFFFFF]">
                Order Summary
              </h2>

              <ul className="mt-5 divide-y divide-[#302018] max-h-72 overflow-y-auto pr-1">
                {items.map((item) => (
                  <li
                    key={item.id}
                    className="py-3 flex items-center justify-between gap-3 text-sm"
                  >
                    <div className="min-w-0">
                      <p className="text-[#FFFFFF] truncate">
                        {item.name}{' '}
                        <span className="text-[#C6A16B]">×{item.quantity}</span>
                      </p>
                      <p className="text-xs text-[#E9DCC7]/55">
                        {item.category}
                      </p>
                    </div>
                    <span className="text-[#E9DCC7] shrink-0">
                      {formatPaise(item.pricePaise * item.quantity)}
                    </span>
                  </li>
                ))}
              </ul>

              <div className="mt-5 pt-5 border-t border-[#C6A16B]/20 space-y-2.5 text-sm">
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
                      : 'Delivery Charges'}
                  </span>
                  <span>
                    {totals.deliveryFeePaise === 0
                      ? 'Complimentary'
                      : formatPaise(totals.deliveryFeePaise, {
                          showDecimals: true,
                        })}
                  </span>
                </div>
                <div className="pt-3 border-t border-[#302018] flex justify-between text-lg font-semibold text-[#FFFFFF]">
                  <span>Final Amount</span>
                  <span className="text-[#C6A16B]">
                    {formatPaise(totals.totalPaise, { showDecimals: true })}
                  </span>
                </div>
              </div>

              <Button
                type="submit"
                variant="primary"
                className="w-full mt-7"
                disabled={placing}
              >
                {placing ? 'Placing Demo Order...' : 'Place Order'}{' '}
                <ArrowRight className="w-4 h-4" />
              </Button>
            </div>
          </div>
        </form>
      </div>
    </div>
  );
}
