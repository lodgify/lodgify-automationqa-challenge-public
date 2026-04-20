import { useNavigate } from "react-router-dom";
import { useCart } from "../App";

export default function CartPage() {
  const { cart, updateQty } = useCart();
  const navigate = useNavigate();

  const items = Object.values(cart);
  const subtotal = items.reduce((sum, { product, qty }) => sum + product.price * qty, 0);
  const shipping = subtotal === 0 ? 0 : subtotal >= 500 ? 0 : 9.99;
  const total = subtotal + shipping;

  if (items.length === 0) {
    return (
      <div className="min-h-[60vh] flex flex-col items-center justify-center gap-4 px-4">
        <div className="w-20 h-20 bg-gray-100 rounded-full flex items-center justify-center">
          <svg className="w-10 h-10 text-gray-300" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 11H4L5 9z" />
          </svg>
        </div>
        <p className="text-lg font-semibold text-gray-700">Your cart is empty</p>
        <p className="text-sm text-gray-400">Add some products to get started.</p>
        <button
          onClick={() => navigate("/products")}
          className="mt-2 bg-indigo-600 text-white text-sm font-semibold px-6 py-3 rounded-full hover:bg-indigo-700 active:scale-95 transition-all shadow-sm"
        >
          Continue shopping
        </button>
      </div>
    );
  }

  return (
    <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      <div className="flex items-center gap-3 mb-8">
        <button
          onClick={() => navigate("/products")}
          className="flex items-center gap-1.5 text-sm text-gray-500 hover:text-indigo-600 transition-colors"
        >
          <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M15 19l-7-7 7-7" />
          </svg>
          Continue shopping
        </button>
        <span className="text-gray-200">|</span>
        <h1 className="text-xl font-bold text-gray-900">Your Cart</h1>
        <span className="text-sm text-gray-400">({items.length} {items.length === 1 ? "item" : "items"})</span>
      </div>

      <div className="flex flex-col lg:flex-row gap-8">

        {/* Items list */}
        <div className="flex-1 flex flex-col gap-4">
          {items.map(({ product, qty }) => (
            <div key={product.id} data-cy="cart-item" className="bg-white rounded-2xl border border-gray-100 shadow-sm p-4 flex gap-4">
              <div className="w-24 h-24 rounded-xl overflow-hidden bg-gray-100 shrink-0">
                {product.image && (
                  <img
                    src={product.image}
                    alt={product.name}
                    className="w-full h-full object-cover"
                    onError={(e) => { e.currentTarget.style.display = "none"; }}
                  />
                )}
              </div>

              <div className="flex-1 min-w-0 flex flex-col gap-1">
                <div className="flex items-start justify-between gap-2">
                  <h3 className="font-semibold text-gray-900 text-sm leading-snug">{product.name}</h3>
                  <button
                    onClick={() => updateQty(product.id, 0)}
                    className="shrink-0 text-gray-300 hover:text-red-400 transition-colors"
                    aria-label="Remove item"
                  >
                    <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
                    </svg>
                  </button>
                </div>

                <p className="text-xs text-gray-400">${product.price.toFixed(2)} each</p>

                <div className="flex items-center justify-between mt-auto pt-2">
                  <div className="flex items-center border border-gray-200 rounded-full overflow-hidden">
                    <button
                      onClick={() => updateQty(product.id, qty - 1)}
                      className="w-7 h-7 flex items-center justify-center text-gray-500 hover:bg-gray-100 transition-colors text-sm font-medium"
                    >
                      −
                    </button>
                    <span className="w-6 text-center text-xs font-semibold text-gray-800">{qty}</span>
                    <button
                      onClick={() => updateQty(product.id, qty + 1)}
                      className="w-7 h-7 flex items-center justify-center text-gray-500 hover:bg-gray-100 transition-colors text-sm font-medium"
                    >
                      +
                    </button>
                  </div>
                  <span className="text-sm font-bold text-gray-900">${(product.price * qty).toFixed(2)}</span>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Order summary */}
        <div className="lg:w-80 shrink-0">
          <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6 flex flex-col gap-4 sticky top-24">
            <h2 className="font-bold text-gray-900 text-base">Order Summary</h2>

            <div className="flex flex-col gap-2 text-sm">
              <div className="flex justify-between text-gray-600">
                <span>Subtotal ({items.reduce((s, i) => s + i.qty, 0)} items)</span>
                <span>${subtotal.toFixed(2)}</span>
              </div>
              <div className="flex justify-between text-gray-600">
                <span>Shipping</span>
                {shipping === 0
                  ? <span className="text-green-600 font-medium">Free</span>
                  : <span>${shipping.toFixed(2)}</span>
                }
              </div>
              {shipping > 0 && (
                <p className="text-xs text-gray-400">Free shipping on orders over $500</p>
              )}
            </div>

            <div className="border-t border-gray-100 pt-4 flex justify-between items-center">
              <span className="font-bold text-gray-900">Total</span>
              <span className="text-xl font-extrabold text-gray-900">${total.toFixed(2)}</span>
            </div>

            <button
              data-cy="proceed-to-checkout"
              onClick={() => navigate("/checkout")}
              className="w-full bg-indigo-600 text-white font-semibold text-sm py-3 rounded-full hover:bg-indigo-700 active:scale-95 transition-all shadow-sm"
            >
              Proceed to Checkout
            </button>
          </div>
        </div>

      </div>
    </main>
  );
}
