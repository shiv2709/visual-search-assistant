import { useRef, useState } from "react";

export default function UploadZone({ onImageSelected, isLoading, compact, resultCount, queryTime }) {
  const inputRef = useRef(null);
  const [preview, setPreview] = useState(null);
  const [isDragging, setIsDragging] = useState(false);

  function handleFile(file) {
    if (!file || !file.type.startsWith("image/")) return;
    setPreview(URL.createObjectURL(file));
    onImageSelected(file);
  }

  function handleDrop(e) {
    e.preventDefault();
    setIsDragging(false);
    handleFile(e.dataTransfer.files[0]);
  }

  function handleDragOver(e) {
    e.preventDefault();
    setIsDragging(true);
  }

  function handleDragLeave() {
    setIsDragging(false);
  }

  function openPicker(e) {
    e.stopPropagation();
    inputRef.current.click();
  }

  // Compact post-search bar
  if (compact && preview) {
    return (
      <div className="flex items-center justify-between bg-slate-900/80 border border-slate-800 rounded-2xl px-5 py-3.5 animate-scaleIn">
        <div className="flex items-center gap-4">
          <div className="relative flex-shrink-0">
            <img
              src={preview}
              alt="Query"
              className="w-12 h-12 rounded-xl object-cover ring-1 ring-white/10"
            />
            {isLoading && (
              <div className="absolute inset-0 rounded-xl bg-slate-900/70 flex items-center justify-center">
                <div className="w-4 h-4 border-2 border-indigo-400 border-t-transparent rounded-full animate-spin" />
              </div>
            )}
          </div>
          <div>
            {isLoading ? (
              <div className="flex items-center gap-2 text-indigo-400 text-sm font-medium">
                <div className="w-3 h-3 border-2 border-indigo-400 border-t-transparent rounded-full animate-spin" />
                Searching...
              </div>
            ) : (
              <>
                <p className="text-white text-sm font-semibold">
                  ✓ Found {resultCount} similar products
                </p>
                <p className="text-slate-500 text-xs mt-0.5">
                  in {queryTime}ms 
                </p>
              </>
            )}
          </div>
        </div>

        <button
          onClick={openPicker}
          className="flex items-center gap-2 text-sm font-medium text-indigo-300 hover:text-white bg-indigo-500/10 hover:bg-indigo-500/25 border border-indigo-500/20 hover:border-indigo-500/50 px-4 py-2 rounded-xl transition-all duration-200 active:scale-95"
        >
          <span>↑</span> Upload Another
        </button>

        <input
          ref={inputRef}
          type="file"
          accept="image/*"
          className="hidden"
          onChange={(e) => handleFile(e.target.files[0])}
        />
      </div>
    );
  }

  // Full upload zone
  return (
    <div
      onClick={openPicker}
      onDrop={handleDrop}
      onDragOver={handleDragOver}
      onDragLeave={handleDragLeave}
      className={`
        relative border rounded-2xl px-8 py-10 text-center cursor-pointer
        transition-all duration-300 ease-out
        ${isDragging
          ? "border-indigo-400 bg-indigo-500/10 scale-[1.01]"
          : "border-dashed border-slate-700 bg-slate-900/40 hover:border-indigo-500/60 hover:bg-indigo-500/5"
        }
      `}
    >
      <input
        ref={inputRef}
        type="file"
        accept="image/*"
        className="hidden"
        onChange={(e) => handleFile(e.target.files[0])}
      />

      {preview ? (
        <div className="flex flex-col items-center gap-4">
          <img
            src={preview}
            alt="Preview"
            className="max-h-44 rounded-2xl object-contain shadow-2xl ring-1 ring-white/10"
          />
          {isLoading ? (
            <div className="flex items-center gap-2 text-indigo-400 text-sm">
              <div className="w-3.5 h-3.5 border-2 border-indigo-400 border-t-transparent rounded-full animate-spin" />
              Analyzing image...
            </div>
          ) : (
            <button
              onClick={openPicker}
              className="text-sm font-medium text-slate-400 hover:text-white bg-slate-800 hover:bg-slate-700 border border-slate-700 hover:border-slate-600 px-4 py-2 rounded-xl transition-all duration-200 active:scale-95"
            >
              Choose a different image
            </button>
          )}
        </div>
      ) : (
        <div className="flex flex-col items-center gap-4">
          <div className={`w-14 h-14 rounded-2xl flex items-center justify-center text-2xl transition-all duration-300 ${
            isDragging
              ? "bg-indigo-500/25 border border-indigo-400/50 scale-110"
              : "bg-indigo-500/10 border border-indigo-500/20"
          }`}>
            {isDragging ? "📂" : "🔍"}
          </div>

          <div>
            <p className="text-white font-semibold text-base mb-1">
              {isDragging ? "Drop to search" : "Drop a product image here"}
            </p>
            <p className="text-slate-500 text-sm">
              or
              <button
                onClick={openPicker}
                className="ml-1.5 text-indigo-400 hover:text-indigo-300 underline underline-offset-2 transition-colors duration-150"
              >
                click to browse
              </button>
            </p>
          </div>

          <button
            onClick={openPicker}
            className="mt-1 flex items-center gap-2 text-sm font-medium text-white bg-indigo-600 hover:bg-indigo-500 px-5 py-2.5 rounded-xl transition-all duration-200 active:scale-95 shadow-lg shadow-indigo-500/20"
          >
            <span>📁</span> Choose Image
          </button>

          <div className="flex gap-2 flex-wrap justify-center">
            {["Shoes", "Clothing", "Bags", "Watches"].map(tag => (
              <span key={tag} className="text-xs text-slate-600 bg-slate-800/80 border border-slate-700/60 px-2.5 py-1 rounded-full">
                {tag}
              </span>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}