import { getImageUrl } from "../api";

export default function ProductCard({ product, rank }) {
  const scorePercent = (product.similarity_score * 100).toFixed(1);

  return (
    <div className="bg-white rounded-2xl shadow-md overflow-hidden hover:shadow-lg transition flex flex-col">
      <div className="relative">
        <img
          src={getImageUrl(product.image_url)}
          alt={product.title}
          className="w-full h-56 object-cover"
          onError={(e) => (e.target.src = "https://placehold.co/300x300?text=No+Image")}
        />
        <span className="absolute top-2 left-2 bg-indigo-600 text-white text-xs font-bold px-2 py-1 rounded-full">
          #{rank}
        </span>
        <span className="absolute top-2 right-2 bg-green-500 text-white text-xs font-bold px-2 py-1 rounded-full">
          {scorePercent}% match
        </span>
      </div>

      <div className="p-4 flex flex-col gap-2 flex-1">
        <h3 className="font-semibold text-gray-800 text-sm leading-tight line-clamp-2">
          {product.title}
        </h3>
        <div className="flex flex-wrap gap-1">
          <span className="text-xs bg-indigo-50 text-indigo-700 px-2 py-0.5 rounded-full">
            {product.category}
          </span>
          <span className="text-xs bg-gray-100 text-gray-600 px-2 py-0.5 rounded-full">
            {product.article_type}
          </span>
          <span className="text-xs bg-gray-100 text-gray-600 px-2 py-0.5 rounded-full">
            {product.color}
          </span>
        </div>

        {product.explanation && (
          <div className="mt-2 p-2 bg-indigo-50 rounded-lg">
            <p className="text-xs text-indigo-800 leading-relaxed">
              💡 {product.explanation}
            </p>
          </div>
        )}
      </div>
    </div>
  );
}