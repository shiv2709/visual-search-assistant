import { useState } from "react";
import UploadZone from "./components/UploadZone";
import ProductCard from "./components/ProductCard";
import { searchSimilarProducts } from "./api";

export default function App() {
  const [results, setResults] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);
  const [queryTime, setQueryTime] = useState(null);

  async function handleImageSelected(file) {
    setIsLoading(true);
    setError(null);
    setResults([]);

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

  return (
    <div className="min-h-screen bg-gray-50">
      <header className="bg-indigo-700 text-white py-6 px-4 text-center shadow">
        <h1 className="text-3xl font-bold">Visual Search Assistant</h1>
        <p className="text-indigo-200 mt-1 text-sm">
          Upload a product image to find visually similar items
        </p>
      </header>

      <main className="max-w-5xl mx-auto px-4 py-10">
        <UploadZone onImageSelected={handleImageSelected} isLoading={isLoading} />

        {error && (
          <div className="mt-6 p-4 bg-red-50 border border-red-200 text-red-700 rounded-xl">
            {error}
          </div>
        )}

        {results.length > 0 && (
          <div className="mt-10">
            <div className="flex justify-between items-center mb-4">
              <h2 className="text-xl font-bold text-gray-800">
                Top {results.length} Similar Products
              </h2>
              <span className="text-sm text-gray-400">
                Found in {queryTime}ms
              </span>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
              {results.map((product, i) => (
                <ProductCard key={product.id} product={product} rank={i + 1} />
              ))}
            </div>
          </div>
        )}
      </main>
    </div>
  );
}