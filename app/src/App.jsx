import { useState, useCallback, createContext, useContext } from "react";
import { Outlet } from "react-router-dom";
import Navbar from "./components/Navbar";
import Toast from "./components/Toast";

export const CartContext = createContext(null);

export function useCart() {
  return useContext(CartContext);
}

export default function App() {
  const [cart, setCart] = useState({});
  const [toasts, setToasts] = useState([]);

  const cartCount = Object.values(cart).reduce((sum, { qty }) => sum + qty, 0);

  const addToCart = useCallback((product, qty = 1) => {
    setCart((prev) => ({
      ...prev,
      [product.id]: {
        product,
        qty: (prev[product.id]?.qty ?? 0) + qty,
      },
    }));
    setToasts((prev) => [
      ...prev,
      { id: Date.now(), message: `${qty}× "${product.name}" added to cart` },
    ]);
  }, []);

  const updateQty = useCallback((productId, qty) => {
    setCart((prev) => {
      if (qty <= 0) {
        const { [productId]: _, ...rest } = prev;
        return rest;
      }
      return { ...prev, [productId]: { ...prev[productId], qty } };
    });
  }, []);

  const clearCart = useCallback(() => setCart({}), []);

  const removeToast = useCallback((id) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  }, []);

  return (
    <CartContext.Provider value={{ cart, cartCount, addToCart, updateQty, clearCart }}>
      <div className="min-h-screen bg-gray-50 font-sans">
        <Navbar cartCount={cartCount} />

        <Outlet />

        <footer className="border-t border-gray-200 bg-white mt-16">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 flex flex-col sm:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-2">
              <div className="w-6 h-6 bg-indigo-600 rounded-md flex items-center justify-center">
                <svg className="w-3 h-3 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M13 10V3L4 14h7v7l9-11h-7z" />
                </svg>
              </div>
              <span className="text-sm font-semibold text-gray-700">Nexora</span>
            </div>
            <p className="text-xs text-gray-400 text-center">Nexora · All rights reserved</p>
          </div>
        </footer>

        <div className="fixed bottom-6 right-6 flex flex-col gap-2 z-50">
          {toasts.map((t) => (
            <Toast key={t.id} message={t.message} onDone={() => removeToast(t.id)} />
          ))}
        </div>
      </div>
    </CartContext.Provider>
  );
}
