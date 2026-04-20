import { useState, useRef } from "react";
import { useNavigate } from "react-router-dom";
import { useCart } from "../App";

function formatCardNumber(value) {
  return value
    .replace(/\D/g, "")
    .slice(0, 16)
    .replace(/(.{4})/g, "$1 ")
    .trim();
}

function formatExpiry(value) {
  const digits = value.replace(/\D/g, "").slice(0, 4);
  if (digits.length >= 3) return digits.slice(0, 2) + " / " + digits.slice(2);
  if (digits.length === 2 && value.endsWith("/")) return digits + " / ";
  return digits;
}

function detectBrand(number) {
  const n = number.replace(/\s/g, "");
  if (/^4/.test(n)) return "visa";
  if (/^5[1-5]/.test(n)) return "mastercard";
  if (/^3[47]/.test(n)) return "amex";
  return null;
}

function CardBrandBadge({ brand }) {
  if (brand === "visa") {
    return (
      <span className="text-white text-lg font-extrabold italic tracking-wider">
        VISA
      </span>
    );
  }
  if (brand === "mastercard") {
    return (
      <div className="flex">
        <div className="w-7 h-7 rounded-full bg-red-500 opacity-90" />
        <div className="w-7 h-7 rounded-full bg-yellow-400 opacity-90 -ml-3" />
      </div>
    );
  }
  if (brand === "amex") {
    return (
      <span className="text-white text-xs font-bold tracking-widest uppercase">
        Amex
      </span>
    );
  }
  return null;
}

function CardPreview({ number, name, expiry }) {
  const brand = detectBrand(number);
  const displayNumber = number
    .padEnd(19, " ")
    .replace(/ /g, (c, i) => (i > 0 && (i + 1) % 5 === 0 ? " " : c));
  const chunks = number ? number.split(" ") : [];

  return (
    <div className="relative w-full aspect-[1.586/1] rounded-2xl overflow-hidden select-none">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-br from-indigo-500 via-purple-600 to-violet-700" />
      <div
        className="absolute inset-0 opacity-20"
        style={{
          backgroundImage:
            "radial-gradient(circle at 80% 20%, white 0%, transparent 50%)",
        }}
      />

      {/* Chip */}
      <div className="absolute top-6 left-6">
        <div className="w-10 h-8 rounded bg-gradient-to-br from-yellow-300 to-yellow-500 shadow-inner grid grid-cols-2 gap-px p-1 opacity-90">
          <div className="bg-yellow-200/60 rounded-sm" />
          <div className="bg-yellow-200/60 rounded-sm" />
          <div className="bg-yellow-200/60 rounded-sm" />
          <div className="bg-yellow-200/60 rounded-sm" />
        </div>
      </div>

      {/* Brand */}
      <div className="absolute top-6 right-6">
        <CardBrandBadge brand={brand} />
      </div>

      {/* Card number */}
      <div className="absolute bottom-14 left-6 right-6">
        <div className="flex gap-4 font-mono text-white text-lg tracking-widest">
          {[0, 1, 2, 3].map((i) => (
            <span key={i} className={chunks[i] ? "opacity-100" : "opacity-30"}>
              {chunks[i] ?? "••••"}
            </span>
          ))}
        </div>
      </div>

      {/* Name & Expiry */}
      <div className="absolute bottom-5 left-6 right-6 flex justify-between items-end">
        <div>
          <p className="text-white/50 text-[9px] uppercase tracking-widest mb-0.5">
            Cardholder
          </p>
          <p className="text-white text-sm font-medium tracking-wide truncate max-w-[160px]">
            {name || "YOUR NAME"}
          </p>
        </div>
        <div className="text-right">
          <p className="text-white/50 text-[9px] uppercase tracking-widest mb-0.5">
            Expires
          </p>
          <p className="text-white text-sm font-medium font-mono">
            {expiry || "MM / YY"}
          </p>
        </div>
      </div>
    </div>
  );
}

export default function CheckoutPage() {
  const { cart, clearCart } = useCart();
  const navigate = useNavigate();
  const [method, setMethod] = useState("card");
  const [fields, setFields] = useState({
    number: "",
    name: "",
    expiry: "",
    cvv: "",
  });
  const [showCvv, setShowCvv] = useState(false);
  const [status, setStatus] = useState("idle"); // "idle" | "processing" | "success"
  const orderRef = useRef(
    `NXR-${Math.random().toString(36).slice(2, 8).toUpperCase()}`,
  );
  const receiptRef = useRef(null); // snapshot of items + total taken before cart is cleared

  const items = Object.values(cart);
  const subtotal = items.reduce(
    (s, { product, qty }) => s + product.price * qty,
    0,
  );
  const shipping = subtotal >= 500 || subtotal === 0 ? 0 : 9.99;
  const total = subtotal + shipping;

  function handlePay() {
    receiptRef.current = { items, total };
    setStatus("processing");
    setTimeout(() => {
      setStatus("success");
      clearCart();
    }, 10_000);
  }

  if (status === "success") {
    return (
      <div
        data-cy="payment-success"
        className="min-h-[70vh] flex items-center justify-center px-4"
      >
        <div className="max-w-md w-full text-center">
          {/* Animated checkmark */}
          <div className="flex justify-center mb-6">
            <div className="w-24 h-24 rounded-full bg-green-100 flex items-center justify-center animate-[scale-in_0.4s_ease-out]">
              <svg
                className="w-12 h-12 text-green-500"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth={2.5}
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M5 13l4 4L19 7"
                />
              </svg>
            </div>
          </div>

          <h1 className="text-2xl font-extrabold text-gray-900 mb-2">
            Payment successful!
          </h1>
          <p className="text-gray-500 text-sm mb-1">
            Thank you for your purchase.
          </p>
          <p className="text-gray-400 text-xs mb-6">
            Order{" "}
            <span className="font-mono font-semibold text-gray-600">
              {orderRef.current}
            </span>{" "}
            · confirmation sent to your email.
          </p>

          <div className="bg-gray-50 border border-gray-100 rounded-2xl p-5 text-left mb-6">
            <p className="text-xs font-semibold text-gray-500 uppercase tracking-wide mb-3">
              Items purchased
            </p>
            <div className="flex flex-col gap-2">
              {receiptRef.current.items.map(({ product, qty }) => (
                <div
                  key={product.id}
                  className="flex items-center justify-between gap-3"
                >
                  <div className="flex items-center gap-2 min-w-0">
                    <div className="w-8 h-8 rounded-lg overflow-hidden bg-gray-200 shrink-0">
                      {product.image && (
                        <img
                          src={product.image}
                          alt={product.name}
                          className="w-full h-full object-cover"
                          onError={(e) => {
                            e.currentTarget.style.display = "none";
                          }}
                        />
                      )}
                    </div>
                    <span className="text-xs text-gray-700 truncate">
                      {product.name}
                    </span>
                  </div>
                  <span className="text-xs font-semibold text-gray-800 shrink-0">
                    ×{qty} · ${(product.price * qty).toFixed(2)}
                  </span>
                </div>
              ))}
            </div>
            <div className="border-t border-gray-200 mt-4 pt-3 flex justify-between">
              <span className="text-sm font-bold text-gray-900">
                Total paid
              </span>
              <span
                data-cy="total-paid"
                className="text-sm font-extrabold text-gray-900"
              >
                ${receiptRef.current.total.toFixed(2)}
              </span>
            </div>
          </div>

          <button
            onClick={() => navigate("/products")}
            className="w-full bg-indigo-600 text-white font-semibold text-sm py-3 rounded-full hover:bg-indigo-700 active:scale-95 transition-all shadow-sm"
          >
            Continue shopping
          </button>
        </div>
      </div>
    );
  }

  function handleNumberChange(e) {
    setFields((f) => ({ ...f, number: formatCardNumber(e.target.value) }));
  }
  function handleExpiryChange(e) {
    setFields((f) => ({ ...f, expiry: formatExpiry(e.target.value) }));
  }

  return (
    <main className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      {/* Back */}
      <button
        onClick={() => navigate("/cart")}
        disabled={status === "processing"}
        className="flex items-center gap-1.5 text-sm text-gray-500 hover:text-indigo-600 transition-colors mb-8 disabled:opacity-40 disabled:pointer-events-none"
      >
        <svg
          className="w-4 h-4"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
          strokeWidth={2}
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M15 19l-7-7 7-7"
          />
        </svg>
        Back to cart
      </button>

      <div className="flex flex-col lg:flex-row gap-8">
        {/* ── Payment form ── */}
        <div className="flex-1">
          <h1 className="text-2xl font-bold text-gray-900 mb-6">Checkout</h1>

          {/* Method tabs */}
          <div className="flex gap-3 mb-6">
            <button
              onClick={() => setMethod("card")}
              className={`flex-1 flex items-center justify-center gap-2 py-3 rounded-xl border-2 text-sm font-semibold transition-all ${
                method === "card"
                  ? "border-indigo-600 bg-indigo-50 text-indigo-700"
                  : "border-gray-200 text-gray-500 hover:border-gray-300"
              }`}
            >
              <svg
                className="w-4 h-4"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth={2}
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M3 10h18M7 15h1m4 0h1m-7 4h12a3 3 0 003-3V8a3 3 0 00-3-3H6a3 3 0 00-3 3v8a3 3 0 003 3z"
                />
              </svg>
              Credit card
            </button>
            <button
              onClick={() => setMethod("paypal")}
              className={`flex-1 flex items-center justify-center gap-2 py-3 rounded-xl border-2 text-sm font-semibold transition-all ${
                method === "paypal"
                  ? "border-blue-500 bg-blue-50 text-blue-700"
                  : "border-gray-200 text-gray-500 hover:border-gray-300"
              }`}
            >
              <span className="font-extrabold">
                <span className="text-blue-700">Pay</span>
                <span className="text-blue-400">Pal</span>
              </span>
            </button>
          </div>

          {method === "card" && (
            <div className="flex flex-col gap-5">
              {/* Live card preview */}
              <div className="max-w-sm mx-auto w-full">
                <CardPreview
                  number={fields.number}
                  name={fields.name}
                  expiry={fields.expiry}
                />
              </div>

              {/* Card number */}
              <div>
                <label className="block text-xs font-semibold text-gray-600 mb-1.5 uppercase tracking-wide">
                  Card number
                </label>
                <div className="relative">
                  <input
                    data-cy="card-number"
                    type="text"
                    inputMode="numeric"
                    placeholder="1234 5678 9012 3456"
                    value={fields.number}
                    onChange={handleNumberChange}
                    className="w-full px-4 py-3 border border-gray-200 rounded-xl text-sm font-mono focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition bg-gray-50"
                  />
                  <div className="absolute right-3 top-1/2 -translate-y-1/2">
                    <CardBrandBadge brand={detectBrand(fields.number)} />
                  </div>
                </div>
              </div>

              {/* Cardholder name */}
              <div>
                <label className="block text-xs font-semibold text-gray-600 mb-1.5 uppercase tracking-wide">
                  Cardholder name
                </label>
                <input
                  data-cy="card-name"
                  type="text"
                  placeholder="Jane Smith"
                  value={fields.name}
                  onChange={(e) =>
                    setFields((f) => ({
                      ...f,
                      name: e.target.value.toUpperCase(),
                    }))
                  }
                  className="w-full px-4 py-3 border border-gray-200 rounded-xl text-sm font-mono focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition bg-gray-50"
                />
              </div>

              {/* Expiry + CVV */}
              <div className="flex gap-4">
                <div className="flex-1">
                  <label className="block text-xs font-semibold text-gray-600 mb-1.5 uppercase tracking-wide">
                    Expiry date
                  </label>
                  <input
                    data-cy="card-expiry"
                    type="text"
                    inputMode="numeric"
                    placeholder="MM / YY"
                    value={fields.expiry}
                    onChange={handleExpiryChange}
                    className="w-full px-4 py-3 border border-gray-200 rounded-xl text-sm font-mono focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition bg-gray-50"
                  />
                </div>
                <div className="flex-1">
                  <label className="block text-xs font-semibold text-gray-600 mb-1.5 uppercase tracking-wide">
                    CVV
                  </label>
                  <div className="relative">
                    <input
                      data-cy="card-cvv"
                      type={showCvv ? "text" : "password"}
                      inputMode="numeric"
                      placeholder="•••"
                      maxLength={4}
                      value={fields.cvv}
                      onChange={(e) =>
                        setFields((f) => ({
                          ...f,
                          cvv: e.target.value.replace(/\D/g, "").slice(0, 4),
                        }))
                      }
                      className="w-full px-4 py-3 border border-gray-200 rounded-xl text-sm font-mono focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition bg-gray-50 pr-10"
                    />
                    <button
                      type="button"
                      onClick={() => setShowCvv((v) => !v)}
                      className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600 transition-colors"
                    >
                      {showCvv ? (
                        <svg
                          className="w-4 h-4"
                          fill="none"
                          viewBox="0 0 24 24"
                          stroke="currentColor"
                          strokeWidth={2}
                        >
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            d="M13.875 18.825A10.05 10.05 0 0112 19c-4.478 0-8.268-2.943-9.543-7a9.97 9.97 0 011.563-3.029m5.858.908a3 3 0 114.243 4.243M9.878 9.878l4.242 4.242M9.88 9.88l-3.29-3.29m7.532 7.532l3.29 3.29M3 3l3.59 3.59m0 0A9.953 9.953 0 0112 5c4.478 0 8.268 2.943 9.543 7a10.025 10.025 0 01-4.132 5.411m0 0L21 21"
                          />
                        </svg>
                      ) : (
                        <svg
                          className="w-4 h-4"
                          fill="none"
                          viewBox="0 0 24 24"
                          stroke="currentColor"
                          strokeWidth={2}
                        >
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"
                          />
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z"
                          />
                        </svg>
                      )}
                    </button>
                  </div>
                </div>
              </div>

              {/* Pay button */}
              <button
                data-cy="pay-btn"
                onClick={handlePay}
                disabled={status === "processing"}
                className="w-full bg-indigo-600 text-white font-bold text-sm py-4 rounded-xl hover:bg-indigo-700 active:scale-[0.99] transition-all shadow-md mt-2 flex items-center justify-center gap-2 disabled:opacity-80 disabled:cursor-not-allowed"
              >
                {status === "processing" ? (
                  <>
                    <svg
                      className="w-4 h-4 animate-spin"
                      fill="none"
                      viewBox="0 0 24 24"
                    >
                      <circle
                        className="opacity-25"
                        cx="12"
                        cy="12"
                        r="10"
                        stroke="currentColor"
                        strokeWidth="4"
                      />
                      <path
                        className="opacity-75"
                        fill="currentColor"
                        d="M4 12a8 8 0 018-8v4a4 4 0 00-4 4H4z"
                      />
                    </svg>
                    Processing payment…
                  </>
                ) : (
                  <>
                    <svg
                      className="w-4 h-4"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                      strokeWidth={2.5}
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z"
                      />
                    </svg>
                    Pay ${total.toFixed(2)}
                  </>
                )}
              </button>

              <p className="text-center text-xs text-gray-400 flex items-center justify-center gap-1">
                <svg
                  className="w-3.5 h-3.5"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  strokeWidth={2}
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z"
                  />
                </svg>
                Payments are encrypted and secure
              </p>
            </div>
          )}

          {method === "paypal" && (
            <div className="flex flex-col items-center justify-center gap-4 py-12 border-2 border-dashed border-gray-200 rounded-2xl">
              <div className="w-16 h-16 bg-blue-50 rounded-full flex items-center justify-center">
                <span className="text-2xl font-extrabold">
                  <span className="text-blue-700">P</span>
                  <span className="text-blue-400">P</span>
                </span>
              </div>
              <p className="text-sm font-semibold text-gray-700">
                Continue with PayPal
              </p>
              <p className="text-xs text-gray-400 text-center max-w-xs">
                You'll be redirected to PayPal to complete your purchase
                securely.
              </p>
              <button
                disabled
                className="mt-2 bg-yellow-400 text-blue-900 font-bold text-sm px-8 py-3 rounded-full opacity-50 cursor-not-allowed"
              >
                PayPal — Coming soon
              </button>
            </div>
          )}
        </div>

        {/* ── Order summary ── */}
        <div className="lg:w-80 shrink-0">
          <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6 sticky top-24">
            <h2 className="font-bold text-gray-900 text-base mb-4">
              Order Summary
            </h2>

            <div className="flex flex-col gap-3 mb-4">
              {items.map(({ product, qty }) => (
                <div key={product.id} className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-lg overflow-hidden bg-gray-100 shrink-0">
                    {product.image && (
                      <img
                        src={product.image}
                        alt={product.name}
                        className="w-full h-full object-cover"
                        onError={(e) => {
                          e.currentTarget.style.display = "none";
                        }}
                      />
                    )}
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-xs font-medium text-gray-800 truncate">
                      {product.name}
                    </p>
                    <p className="text-xs text-gray-400">Qty {qty}</p>
                  </div>
                  <span className="text-xs font-semibold text-gray-800 shrink-0">
                    ${(product.price * qty).toFixed(2)}
                  </span>
                </div>
              ))}
            </div>

            <div className="border-t border-gray-100 pt-4 flex flex-col gap-2 text-sm">
              <div className="flex justify-between text-gray-500">
                <span>Subtotal</span>
                <span>${subtotal.toFixed(2)}</span>
              </div>
              <div className="flex justify-between text-gray-500">
                <span>Shipping</span>
                {shipping === 0 ? (
                  <span className="text-green-600 font-medium">Free</span>
                ) : (
                  <span>${shipping.toFixed(2)}</span>
                )}
              </div>
            </div>

            <div className="border-t border-gray-100 mt-4 pt-4 flex justify-between items-center">
              <span className="font-bold text-gray-900">Total</span>
              <span className="text-xl font-extrabold text-gray-900">
                ${total.toFixed(2)}
              </span>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
