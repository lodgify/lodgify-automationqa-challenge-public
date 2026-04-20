import { useState } from "react";

const BADGES = ["New", "Hot", "Sale", "Limited"];
const COLORS = [
  "from-violet-400 to-indigo-500",
  "from-cyan-400 to-blue-500",
  "from-rose-400 to-pink-500",
  "from-amber-400 to-orange-500",
];

function StarRating({ rating, count }) {
  const full = Math.floor(rating);
  const hasHalf = rating - full >= 0.5;

  return (
    <div className="flex items-center gap-1">
      {Array.from({ length: 5 }).map((_, i) => {
        const filled = i < full;
        const half = !filled && hasHalf && i === full;
        return (
          <svg
            key={i}
            className={`w-3.5 h-3.5 ${filled || half ? "text-amber-400" : "text-gray-200"}`}
            fill="currentColor"
            viewBox="0 0 20 20"
          >
            <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
          </svg>
        );
      })}
      <span className="text-xs text-gray-400 ml-1">
        {rating.toFixed(1)} ({count.toLocaleString()})
      </span>
    </div>
  );
}

export default function ProductCard({ product, onAddToCart }) {
  const [qty, setQty] = useState(1);
  const originalPrice = (product.price * 1.2).toFixed(2);
  const badge = BADGES[product.id % BADGES.length];
  const gradient = COLORS[product.id % COLORS.length];

  return (
    <div data-cy="product-card" className="bg-white rounded-2xl overflow-hidden border border-gray-100 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300 group flex flex-col">

      {/* Image area */}
      <div className={`relative bg-gradient-to-br ${gradient} aspect-[4/3] overflow-hidden`}>
        {product.image && (
          <img
            src={product.image}
            alt={product.name}
            className="absolute inset-0 w-full h-full object-cover"
            onError={(e) => { e.currentTarget.style.display = "none"; }}
          />
        )}
        <div className="absolute inset-0 bg-black/0 group-hover:bg-black/5 transition-colors duration-300" />

        {/* Badge */}
        <span className="absolute top-3 left-3 bg-white/90 backdrop-blur-sm text-indigo-700 text-[11px] font-bold px-2.5 py-1 rounded-full uppercase tracking-wide shadow-sm">
          {badge}
        </span>

        {/* Wishlist */}
        <button className="absolute top-3 right-3 w-8 h-8 bg-white/90 backdrop-blur-sm rounded-full flex items-center justify-center text-gray-400 hover:text-rose-500 transition-colors shadow-sm opacity-0 group-hover:opacity-100">
          <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
          </svg>
        </button>
      </div>

      {/* Info */}
      <div className="p-4 flex flex-col flex-1 gap-2">
        <div className="flex items-center justify-between">
          <span className="text-[11px] font-semibold text-indigo-500 uppercase tracking-wider">Gaming</span>
          <span className="text-[11px] text-gray-400">#{product.id}</span>
        </div>

        <h3 data-cy="product-name" className="font-semibold text-gray-900 text-sm leading-snug">{product.name}</h3>

        <p className="text-xs text-gray-500 leading-relaxed line-clamp-2 min-h-[2.5rem]">{product.description}</p>

        <StarRating rating={product.reviews.rating} count={product.reviews.count} />

        <div className="mt-auto pt-3 border-t border-gray-50 flex flex-col gap-2">
          <div>
            <span className="text-lg font-bold text-gray-900">${product.price.toFixed(2)}</span>
            <span className="text-xs text-gray-400 line-through ml-1.5">${originalPrice}</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="flex items-center border border-gray-200 rounded-full overflow-hidden">
              <button
                data-cy="qty-decrement"
                onClick={() => setQty((q) => Math.max(1, q - 1))}
                className="w-7 h-7 flex items-center justify-center text-gray-500 hover:bg-gray-100 transition-colors text-sm font-medium"
              >
                −
              </button>
              <span data-cy="qty-value" className="w-6 text-center text-xs font-semibold text-gray-800">{qty}</span>
              <button
                data-cy="qty-increment"
                onClick={() => setQty((q) => q + 1)}
                className="w-7 h-7 flex items-center justify-center text-gray-500 hover:bg-gray-100 transition-colors text-sm font-medium"
              >
                +
              </button>
            </div>
            <button
              data-cy="add-to-cart"
              onClick={() => { onAddToCart(product, qty); setQty(1); }}
              className="flex-1 bg-indigo-600 text-white text-xs font-semibold px-3.5 py-2 rounded-full hover:bg-indigo-700 active:scale-95 transition-all shadow-sm"
            >
              Add to cart
            </button>
          </div>
        </div>
      </div>

    </div>
  );
}
