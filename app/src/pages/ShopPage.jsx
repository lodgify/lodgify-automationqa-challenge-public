import { useEffect, useState, useCallback } from "react";
import { getProducts } from "../api/productApi";
import ProductList from "../components/ProductList";
import SkeletonCard from "../components/SkeletonCard";
import ErrorBoundary from "../components/ErrorBoundary";
import { useCart } from "../App";

export default function ShopPage() {
  const { addToCart } = useCart();
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [boundaryKey, setBoundaryKey] = useState(0);

  const fetchProducts = useCallback(() => {
    setLoading(true);
    setError(null);
    setProducts([]);
    getProducts()
      .then(setProducts)
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false));
  }, []);

  useEffect(() => {
    fetchProducts();
  }, [fetchProducts]);

  const handleRetry = useCallback(() => {
    setBoundaryKey((k) => k + 1);
    fetchProducts();
  }, [fetchProducts]);

  return (
    <>
      {/* Hero */}
      <div className="bg-gradient-to-br from-indigo-600 via-indigo-700 to-violet-700 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-24">
          <div className="max-w-2xl">
            <h1 className="text-4xl md:text-5xl font-extrabold leading-tight tracking-tight mb-4">
              Discover our
              <br />
              <span className="text-indigo-200">latest products</span>
            </h1>
            <div className="flex flex-wrap gap-3">
              <button className="bg-white text-indigo-700 font-semibold text-sm px-6 py-3 rounded-full hover:bg-indigo-50 active:scale-95 transition-all shadow-lg">
                Shop now
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Filters bar */}
      <div className="border-b border-gray-200 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-2 py-3 overflow-x-auto scrollbar-hide">
            {["All", "Gaming", "Electronics", "Accessories", "Gadgets", "New arrivals", "Sale"].map((tag, i) => (
              <button
                key={tag}
                className={`shrink-0 text-xs font-medium px-4 py-1.5 rounded-full border transition-colors ${
                  i === 0
                    ? "bg-indigo-600 text-white border-indigo-600"
                    : "bg-white text-gray-600 border-gray-200 hover:border-indigo-400 hover:text-indigo-600"
                }`}
              >
                {tag}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Main content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h2 className="text-xl font-bold text-gray-900">All Products</h2>
            {!loading && !error && (
              <p className="text-sm text-gray-400 mt-0.5">{products.length} items found</p>
            )}
          </div>
          <button className="hidden sm:flex items-center gap-1.5 text-sm text-gray-500 hover:text-gray-700 transition-colors">
            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M3 4a1 1 0 011-1h16a1 1 0 011 1v2a1 1 0 01-.293.707L13 13.414V19a1 1 0 01-.553.894l-4 2A1 1 0 017 21v-7.586L3.293 6.707A1 1 0 013 6V4z" />
            </svg>
            Filter & sort
          </button>
        </div>

        {error && (
          <div className="flex items-center gap-3 bg-red-50 border border-red-200 text-red-700 text-sm px-4 py-3 rounded-xl mb-6">
            <svg className="w-4 h-4 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
            Failed to load products: {error}
          </div>
        )}

        {loading && (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
            {Array.from({ length: 4 }).map((_, i) => <SkeletonCard key={i} />)}
          </div>
        )}

        {!loading && !error && (
          <ErrorBoundary key={boundaryKey} onRetry={handleRetry}>
            <ProductList products={products} onAddToCart={addToCart} />
          </ErrorBoundary>
        )}
      </main>
    </>
  );
}
