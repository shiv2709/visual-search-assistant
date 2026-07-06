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
  const [searchKey, setSearchKey] = useState(0);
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
      setSearchKey(k => k + 1);
    } catch (err) {
      setError(err.message);
    } finally {
      setIsLoading(false);
    }
  }

  function handleCardClick(id) {
    setExpandedId(prev => prev === id ? null : id);
  }

  const topRow = results.slice(0, 3);
  const bottomRow = results.slice(3);

  return (
    <div className="min-h-screen bg-[#0f0f13] text-white flex flex-col">
      {/* Navbar */}
      <nav className="border-b border-white/5 px-6 py-3 flex items-center justify-between flex-shrink-0">
        <div className="flex items-center gap-2">
          <div className="w-7 h-7 bg-indigo-500 rounded-lg flex items-center justify-center text-sm font-bold">✦</div>
          <span className="font-semibold text-white tracking-tight">VisualSearch</span>
        </div>
        <span className="text-xs text-slate-500 bg-slate-800/80 px-3 py-1 rounded-full border border-slate-700/60">
          CLIP · FAISS · Groq
        </span>
      </nav>

      <main className="flex-1 max-w-5xl mx-auto w-full px-4">
        {/* Hero */}
        <div className={`text-center transition-all duration-500 ease-out ${
          hasResults ? "pt-4 pb-3" : "pt-12 pb-8"
        }`}>
          <div className={`transition-all duration-500 ease-out ${
            hasResults
              ? "opacity-0 max-h-0 overflow-hidden pointer-events-none mb-0"
              : "opacity-100 max-h-72 mb-0"
          }`}>
            <div className="inline-flex items-center gap-2 bg-indigo-500/10 border border-indigo-500/20 rounded-full px-4 py-1.5 text-indigo-400 text-xs font-medium mb-5 tracking-widest uppercase">
              ✦ Multimodal AI Search
            </div>
            <h1 className="text-5xl md:text-6xl font-bold tracking-tight mb-3">
              Find Similar
              <span className="bg-gradient-to-r from-indigo-400 to-violet-400 bg-clip-text text-transparent"> Products</span>
            </h1>
            <p className="text-slate-400 text-base max-w-md mx-auto leading-relaxed">
              Upload any product image. CLIP + FAISS finds visually similar items instantly.
            </p>
          </div>
        </div>

        {/* Upload Zone */}
        <div className={`mx-auto transition-all duration-500 ease-out ${
          hasResults ? "max-w-full mb-5" : "max-w-lg mb-8"
        }`}>
          <UploadZone
            onImageSelected={handleImageSelected}
            isLoading={isLoading}
            compact={hasResults}
            resultCount={results.length}
            queryTime={queryTime}
          />
        </div>

        {error && (
          <div className="max-w-lg mx-auto mb-5 p-3 bg-red-500/10 border border-red-500/20 text-red-400 rounded-xl text-sm text-center">
            ⚠ {error}
          </div>
        )}

        {/* Results */}
        {hasResults && (
          <div key={searchKey} className="pb-10 animate-fadeIn flex flex-col gap-5">
            {/* Top row — always 3 */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
              {topRow.map((product, i) => (
                <ProductCard
                  key={product.id}
                  product={product}
                  rank={i + 1}
                  isExpanded={expandedId === product.id}
                  isDimmed={expandedId !== null && expandedId !== product.id}
                  onClick={() => handleCardClick(product.id)}
                  animationDelay={i * 80}
                />
              ))}
            </div>

            {/* Bottom row — centered */}
            {bottomRow.length > 0 && (
              <div className={`grid gap-5 mx-auto w-full ${
                bottomRow.length === 1 ? "grid-cols-1 max-w-sm" :
                bottomRow.length === 2 ? "grid-cols-2 max-w-2xl" :
                "grid-cols-3"
              }`}>
                {bottomRow.map((product, i) => (
                  <ProductCard
                    key={product.id}
                    product={product}
                    rank={i + 4}
                    isExpanded={expandedId === product.id}
                    isDimmed={expandedId !== null && expandedId !== product.id}
                    onClick={() => handleCardClick(product.id)}
                    animationDelay={(i + 3) * 80}
                  />
                ))}
              </div>
            )}

            {expandedId && (
              <p className="text-center text-xs text-slate-600">
                Click the card again to collapse
              </p>
            )}
          </div>
        )}
      </main>

      <footer className="border-t border-white/5 py-3 text-center flex-shrink-0">
        <p className="text-xs text-slate-700">
          © 2026 VisualSearch AI
        </p>
      </footer>
    </div>
  );
}