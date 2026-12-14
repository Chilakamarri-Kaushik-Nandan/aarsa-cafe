import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
} from 'react';
import { calculateOrderTotals } from '../utils/currency';

const CART_STORAGE_KEY = 'aarsa_cart_v1';

const CartContext = createContext(null);

function loadInitialCart() {
  try {
    const raw = localStorage.getItem(CART_STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    return parsed.filter(
      (item) =>
        item &&
        typeof item.id === 'string' &&
        Number.isFinite(item.pricePaise) &&
        Number.isFinite(item.quantity) &&
        item.quantity > 0
    );
  } catch {
    return [];
  }
}

export function CartProvider({ children }) {
  const [items, setItems] = useState(loadInitialCart);
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);
  const [fulfillmentType, setFulfillmentType] = useState('delivery');
  const [toast, setToast] = useState(null);
  const [flyingItem, setFlyingItem] = useState(null);

  const cartIconRef = useRef(null);
  const toastTimerRef = useRef(null);
  const flyTimerRef = useRef(null);

  useEffect(() => {
    try {
      localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(items));
    } catch {
      // Ignore storage quota issues gracefully
    }
  }, [items]);

  useEffect(() => {
    return () => {
      if (toastTimerRef.current) clearTimeout(toastTimerRef.current);
      if (flyTimerRef.current) clearTimeout(flyTimerRef.current);
    };
  }, []);

  const showToast = useCallback((message, productName) => {
    if (toastTimerRef.current) clearTimeout(toastTimerRef.current);
    setToast({
      id: Date.now(),
      message,
      productName,
    });
    toastTimerRef.current = setTimeout(() => {
      setToast(null);
    }, 3000);
  }, []);

  const dismissToast = useCallback(() => {
    if (toastTimerRef.current) clearTimeout(toastTimerRef.current);
    setToast(null);
  }, []);

  const triggerFlyToCart = useCallback((sourceElement, productImage, productName) => {
    if (!sourceElement || !cartIconRef.current) return;
    if (
      typeof window !== 'undefined' &&
      window.matchMedia &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
    ) {
      return;
    }

    const fromRect = sourceElement.getBoundingClientRect();
    const toRect = cartIconRef.current.getBoundingClientRect();

    if (fromRect.width === 0 || toRect.width === 0) return;

    if (flyTimerRef.current) clearTimeout(flyTimerRef.current);

    setFlyingItem({
      id: Date.now(),
      image: productImage,
      name: productName,
      fromX: fromRect.left + fromRect.width / 2,
      fromY: fromRect.top + fromRect.height / 2,
      toX: toRect.left + toRect.width / 2,
      toY: toRect.top + toRect.height / 2,
    });

    flyTimerRef.current = setTimeout(() => {
      setFlyingItem(null);
    }, 750);
  }, []);

  const addItem = useCallback(
    (product, quantity = 1, sourceElement = null) => {
      if (!product || !product.available) return;

      const qty = Math.max(1, Math.round(quantity));

      setItems((prev) => {
        const existingIndex = prev.findIndex((i) => i.id === product.id);
        if (existingIndex > -1) {
          const updated = [...prev];
          updated[existingIndex] = {
            ...updated[existingIndex],
            quantity: updated[existingIndex].quantity + qty,
          };
          return updated;
        }
        return [
          ...prev,
          {
            id: product.id,
            name: product.name,
            category: product.category,
            pricePaise: product.pricePaise,
            image: product.image,
            quantity: qty,
          },
        ];
      });

      triggerFlyToCart(sourceElement, product.image, product.name);
      showToast('Added to your AARSA selection', product.name);
    },
    [showToast, triggerFlyToCart]
  );

  const removeItem = useCallback((productId) => {
    setItems((prev) => prev.filter((item) => item.id !== productId));
  }, []);

  const updateQuantity = useCallback((productId, nextQuantity) => {
    const qty = Math.round(nextQuantity);
    if (qty <= 0) {
      setItems((prev) => prev.filter((item) => item.id !== productId));
      return;
    }
    setItems((prev) =>
      prev.map((item) =>
        item.id === productId ? { ...item, quantity: qty } : item
      )
    );
  }, []);

  const incrementQuantity = useCallback((productId) => {
    setItems((prev) =>
      prev.map((item) =>
        item.id === productId ? { ...item, quantity: item.quantity + 1 } : item
      )
    );
  }, []);

  const decrementQuantity = useCallback((productId) => {
    setItems((prev) =>
      prev
        .map((item) =>
          item.id === productId
            ? { ...item, quantity: item.quantity - 1 }
            : item
        )
        .filter((item) => item.quantity > 0)
    );
  }, []);

  const clearCart = useCallback(() => {
    setItems([]);
  }, []);

  const itemCount = useMemo(
    () => items.reduce((count, item) => count + item.quantity, 0),
    [items]
  );

  const totals = useMemo(
    () => calculateOrderTotals(items, fulfillmentType),
    [items, fulfillmentType]
  );

  const value = useMemo(
    () => ({
      items,
      itemCount,
      totals,
      fulfillmentType,
      setFulfillmentType,
      isDrawerOpen,
      openDrawer: () => setIsDrawerOpen(true),
      closeDrawer: () => setIsDrawerOpen(false),
      toggleDrawer: () => setIsDrawerOpen((prev) => !prev),
      addItem,
      removeItem,
      updateQuantity,
      incrementQuantity,
      decrementQuantity,
      clearCart,
      toast,
      dismissToast,
      flyingItem,
      cartIconRef,
    }),
    [
      items,
      itemCount,
      totals,
      fulfillmentType,
      isDrawerOpen,
      addItem,
      removeItem,
      updateQuantity,
      incrementQuantity,
      decrementQuantity,
      clearCart,
      toast,
      dismissToast,
      flyingItem,
    ]
  );

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart() {
  const ctx = useContext(CartContext);
  if (!ctx) {
    throw new Error('useCart must be used within a CartProvider');
  }
  return ctx;
}
