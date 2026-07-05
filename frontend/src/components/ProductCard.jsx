import { getImageUrl } from "../api";

function parsedExplanation(raw) {
  if (!raw) return null;
  const matchLine = raw.match(/MATCHES:\s*(.+)/i);
  const diffLine = raw.match(/DIFFERENCE:\s*(.+)/i);
  const matches = matchLine
    ? matchLine[1].split("|").map(s => s.trim()).filter(Boolean)
    : null;
  const difference = diffLine ? diffLine[1].trim() : null;
  if (!matches && !difference) return null;
  return { matches, difference };
}

function ScoreBadge({ score }) {
  const pct = parseFloat(score);
  let color;
  if (pct >= 95) color = "bg-green-500/20 text-green-400 border-green-500/30";
  else if (pct >= 85) color = "bg-indigo-500/20 text-indigo-300 border-indigo-500/30";
  else if (pct >= 75) color = "bg-yellow-500/20 text-yellow-400 border-yellow-500/30";
  else color = "bg-red-500/20 text-red-400 border-red-500/30";

  return (
    <span className={`animate-badgePop text-xs font-bold px-2 py-0.5 rounded-full backdrop-blur-sm border ${color}`}>
      {pct}%
    </span>
  );
}

export default function ProductCard({ product, rank, isExpanded, isDimmed, onClick, animationDelay = 0 }) {
  const scorePercent = (product.similarity_score * 100).toFixed(1);
  const parsed = parsedExplanation(product.explanation);
  const rawExplanation = product.explanation;

  return (
    <div
      onClick={onClick}
      style={{ animationDelay: `${animationDelay}ms` }}
      className={`
        animate-fadeInUp
        relative bg-slate-900 border rounded-2xl overflow-hidden flex flex-col
        cursor-pointer select-none
        transition-all duration-300 ease-out
        ${isExpanded
          ? "border-indigo-500/50 shadow-2xl shadow-indigo-500/20 scale-[1.03] z-10"
          : "border-slate-800 hover:border-indigo-500/40 hover:shadow-xl hover:shadow-indigo-500/15 hover:scale-[1.02] hover:z-10"
        }
        ${isDimmed ? "opacity-50 scale-[0.98]" : "opacity-100"}
      `}
    >
      {/* Image */}
      <div className="relative overflow-hidden bg-slate-800">
        <img
          src={getImageUrl(product.image_url)}
          alt={product.title}
          className={`w-full h-56 object-cover transition-transform duration-500 ${
            isExpanded ? "scale-105" : "group-hover:scale-105"
          }`}
          onError={(e) => {
            e.target.src = "https://placehold.co/400x300/1e293b/334155?text=No+Image";
          }}
        />
        <div className={`absolute inset-0 bg-gradient-to-t from-slate-900/70 via-transparent to-transparent transition-opacity duration-300 ${
          isExpanded ? "opacity-80" : "opacity-60"
        }`} />

        <span className="absolute top-3 left-3 bg-slate-900/80 backdrop-blur-sm text-slate-300 text-xs font-medium px-2 py-0.5 rounded-full border border-slate-700/60">
          #{rank}
        </span>
        <span className="absolute top-3 right-3">
          <ScoreBadge score={scorePercent} />
        </span>
      </div>

      {/* Content */}
      <div className="p-4 flex flex-col gap-2.5 flex-1">
        <h3 className="text-sm font-semibold text-white leading-snug line-clamp-2">
          {product.title}
        </h3>

        <div className="flex flex-wrap gap-1.5">
          <span className="text-xs bg-indigo-500/10 text-indigo-400 border border-indigo-500/20 px-2 py-0.5 rounded-full">
            {product.category}
          </span>
          <span className="text-xs bg-slate-800 text-slate-400 border border-slate-700/60 px-2 py-0.5 rounded-full">
            {product.article_type}
          </span>
          <span className="text-xs bg-slate-800 text-slate-400 border border-slate-700/60 px-2 py-0.5 rounded-full">
            {product.color}
          </span>
        </div>

        {/* Explanation section */}
        <div className="mt-auto pt-2.5 border-t border-slate-800">
          {/* Collapsed preview — always show 2 lines */}
          {!isExpanded && (
            <div>
              <p className="text-xs text-slate-400 leading-relaxed line-clamp-2">
                {parsed
                  ? `💡 ${[...(parsed.matches || []), parsed.difference].filter(Boolean).join(" · ")}`
                  : `💡 ${rawExplanation || "Click to see explanation"}`
                }
              </p>
              <p className="text-xs text-indigo-500/70 mt-1.5 font-medium">
                Click to expand ↓
              </p>
            </div>
          )}

          {/* Expanded — structured or raw */}
          {isExpanded && (
            <div className="animate-fadeIn flex flex-col gap-2.5">
              {parsed ? (
                <>
                  {parsed.matches && parsed.matches.length > 0 && (
                    <div>
                      <p className="text-xs font-semibold text-slate-300 mb-1.5 uppercase tracking-wide">
                        Why it matches
                      </p>
                      <ul className="space-y-1">
                        {parsed.matches.map((m, i) => (
                          <li key={i} className="text-xs text-slate-400 flex items-start gap-2">
                            <span className="text-indigo-400 mt-0.5 flex-shrink-0">•</span>
                            {m}
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}
                  {parsed.difference && (
                    <div>
                      <p className="text-xs font-semibold text-slate-300 mb-1.5 uppercase tracking-wide">
                        Key difference
                      </p>
                      <p className="text-xs text-slate-400 flex items-start gap-2">
                        <span className="text-orange-400 mt-0.5 flex-shrink-0">↗</span>
                        {parsed.difference}
                      </p>
                    </div>
                  )}
                </>
              ) : (
                <p className="text-xs text-slate-400 leading-relaxed">
                  💡 {rawExplanation}
                </p>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}