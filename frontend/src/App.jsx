import { useState } from "react";
import UploadZone from "./components/UploadZone";
import ProductCard from "./components/ProductCard";
import { searchSimilarProducts } from "./api";

export default function App() {
  const [results, setResults] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);
  const [queryTime, setQueryTime] = useState(null);
  const [expandedId, setExpandedId] = useState(null);
  const hasResults = results.length > 0;

  async function handleImageSelected(file) {
    setIsLoading(true);
    setError(null);
    setResults([]);
    setExpandedId(null);
    try {
      const data = await searchSimilarProducts(file);
      setResults(data.results);
      setQueryTime(data.query_time_ms);
    } catch (err) {
      setError(err.message);
    } finally {
      setIsLoading(false);
    }
  }

  function handleCardClick(id) {
    setExpandedId(prev => prev === id ? null : id);
  }

  return (
    <div className="min-h-screen bg-[#0f0f13] text-white">
      {/* Navbar */}
      <nav className="border-b border-white/5 px-8 py-3 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="w-7 h-7 bg-indigo-500 rounded-lg flex items-center justify-center text-sm">✦</div>
          <span className="font-semibold text-white tracking-tight">VisualSearch</span>
        </div>
        <span className="text-xs text-slate-500 bg-slate-800 px-3 py-1 rounded-full border border-slate-700">
          Powered by CLIP + FAISS
        </span>
      </nav>

      <main className="max-w-5xl mx-auto px-4">

        {/* Hero — tall on landing, collapsed on results */}
        <div className={`text-center transition-all duration-500 ease-out ${
          hasResults ? "pt-5 pb-3" : "pt-14 pb-8"
        }`}>

          {/* Full hero — only visible before search */}
          <div className={`transition-all duration-500 ease-out ${
            hasResults
              ? "opacity-0 max-h-0 overflow-hidden pointer-events-none"
              : "opacity-100 max-h-64"
          }`}>
            <div className="inline-flex items-center gap-2 bg-indigo-500/10 border border-indigo-500/20 rounded-full px-4 py-1.5 text-indigo-400 text-xs font-medium mb-4 tracking-wide uppercase">
              ✦ Multimodal AI Search
            </div>
            <h1 className="text-5xl md:text-6xl font-bold tracking-tight mb-3">
              Find Similar
              <span className="bg-gradient-to-r from-indigo-400 to-violet-400 bg-clip-text text-transparent"> Products</span>
            </h1>
            <p className="text-slate-400 text-base max-w-md mx-auto leading-relaxed">
              Upload any product image. Our AI finds the 5 most visually similar items and explains why.
            </p>
          </div>

          {/* Compact header — only visible after search */}
          {hasResults && (
            <div className="flex items-center justify-between">
              <h2 className="text-sm font-semibold text-slate-400 tracking-wide uppercase">
                Top {results.length} Similar Products
              </h2>
              <span className="text-xs text-slate-500 bg-slate-800/80 border border-slate-700 px-3 py-1 rounded-full">
                ⚡ {queryTime}ms
              </span>
            </div>
          )}
        </div>

        {/* Upload Zone */}
        <div className={`mx-auto transition-all duration-500 ease-out ${
          hasResults ? "max-w-full mb-4" : "max-w-xl mb-10"
        }`}>
          <UploadZone
            onImageSelected={handleImageSelected}
            isLoading={isLoading}
            compact={hasResults}
          />
        </div>

        {error && (
          <div className="max-w-xl mx-auto mb-4 p-3 bg-red-500/10 border border-red-500/20 text-red-400 rounded-2xl text-sm text-center">
            {error}
          </div>
        )}

        {/* Results */}
        {hasResults && (
          <div className="pb-12">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {results.map((product, i) => (
                <ProductCard
                  key={product.id}
                  product={product}
                  rank={i + 1}
                  isExpanded={expandedId === product.id}
                  isDimmed={expandedId !== null && expandedId !== product.id}
                  onClick={() => handleCardClick(product.id)}
                />
              ))}
            </div>
            {expandedId && (
              <p className="text-center text-xs text-slate-600 mt-4">
                Click the card again to collapse
              </p>
            )}
          </div>
        )}
      </main>
    </div>
  );
}