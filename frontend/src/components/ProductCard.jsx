import { getImageUrl } from "../api";

export default function ProductCard({ product, rank }) {
  const scorePercent = (product.similarity_score * 100).toFixed(1);
  const isTopMatch = scorePercent >= 95;

  return (
    <div className="group bg-slate-900 border border-slate-800 rounded-2xl overflow-hidden hover:border-indigo-500/40 hover:shadow-lg hover:shadow-indigo-500/10 transition-all duration-300 flex flex-col h-full">
      {/* Image */}
      <div className="relative overflow-hidden bg-slate-800">
        <img
          src={getImageUrl(product.image_url)}
          alt={product.title}
          className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-500"
          onError={(e) => {
            e.target.src = "https://placehold.co/300x300/1e293b/334155?text=No+Image";
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-slate-900/60 to-transparent" />
        <span className="absolute top-2.5 left-2.5 bg-slate-900/80 backdrop-blur-sm text-slate-300 text-xs font-medium px-2 py-0.5 rounded-full border border-slate-700">
          #{rank}
        </span>
        <span className={`absolute top-2.5 right-2.5 text-xs font-bold px-2 py-0.5 rounded-full backdrop-blur-sm border ${
          isTopMatch
            ? "bg-green-500/20 text-green-400 border-green-500/30"
            : "bg-indigo-500/20 text-indigo-300 border-indigo-500/30"
        }`}>
          {scorePercent}% match
        </span>
      </div>

      {/* Content */}
      <div className="p-4 flex flex-col gap-3 flex-1">
        <h3 className="text-sm font-semibold text-white leading-snug line-clamp-2">
          {product.title}
        </h3>

        <div className="flex flex-wrap gap-1.5">
          <span className="text-xs bg-indigo-500/10 text-indigo-400 border border-indigo-500/20 px-2 py-0.5 rounded-full">
            {product.category}
          </span>
          <span className="text-xs bg-slate-800 text-slate-400 border border-slate-700 px-2 py-0.5 rounded-full">
            {product.article_type}
          </span>
          <span className="text-xs bg-slate-800 text-slate-400 border border-slate-700 px-2 py-0.5 rounded-full">
            {product.color}
          </span>
        </div>

        {product.explanation && (
          <div className="mt-auto pt-3 border-t border-slate-800">
            <p className="text-xs text-slate-400 leading-relaxed line-clamp-3">
              💡 {product.explanation}
            </p>
          </div>
        )}
      </div>
    </div>
  );
}