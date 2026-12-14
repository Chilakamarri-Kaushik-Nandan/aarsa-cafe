/**
 * Currency utilities using integer paise internally to avoid floating-point errors.
 * 1 INR = 100 paise.
 */

export const TAX_RATE_BPS = 500; // 5.00% GST (500 basis points)
export const FREE_DELIVERY_THRESHOLD_PAISE = 99900; // ₹999.00
export const STANDARD_DELIVERY_FEE_PAISE = 4900; // ₹49.00

/**
 * Converts rupees to integer paise.
 * @param {number} rupees
 * @returns {number}
 */
export function rupeesToPaise(rupees) {
  return Math.round(Number(rupees) * 100);
}

/**
 * Formats integer paise as an INR string (e.g., ₹149 or ₹149.50).
 * @param {number} paise
 * @param {{ showDecimals?: boolean }} [options]
 * @returns {string}
 */
export function formatPaise(paise, { showDecimals = false } = {}) {
  const safePaise = Number.isFinite(paise) ? Math.round(paise) : 0;
  const rupees = safePaise / 100;

  if (!showDecimals && safePaise % 100 === 0) {
    return `₹${rupees.toLocaleString('en-IN')}`;
  }

  return `₹${rupees.toLocaleString('en-IN', {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  })}`;
}

/**
 * Calculates cart totals strictly in integer paise.
 * @param {Array<{ pricePaise: number, quantity: number }>} items
 * @param {'delivery' | 'pickup'} fulfillmentType
 */
export function calculateOrderTotals(items, fulfillmentType = 'delivery') {
  const subtotalPaise = items.reduce(
    (sum, item) => sum + Math.round(item.pricePaise) * Math.round(item.quantity),
    0
  );

  // Integer tax calculation: round(subtotal * 500 / 10000)
  const taxPaise = Math.round((subtotalPaise * TAX_RATE_BPS) / 10000);

  let deliveryFeePaise = 0;
  if (
    fulfillmentType === 'delivery' &&
    subtotalPaise > 0 &&
    subtotalPaise < FREE_DELIVERY_THRESHOLD_PAISE
  ) {
    deliveryFeePaise = STANDARD_DELIVERY_FEE_PAISE;
  }

  const totalPaise = subtotalPaise + taxPaise + deliveryFeePaise;

  return {
    subtotalPaise,
    taxPaise,
    deliveryFeePaise,
    totalPaise,
  };
}
