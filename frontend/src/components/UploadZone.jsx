import { useRef, useState } from "react";

export default function UploadZone({ onImageSelected, isLoading, compact }) {
  const inputRef = useRef(null);
  const [preview, setPreview] = useState(null);

  function handleFile(file) {
    if (!file || !file.type.startsWith("image/")) return;
    setPreview(URL.createObjectURL(file));
    onImageSelected(file);
  }

  function handleDrop(e) {
    e.preventDefault();
    handleFile(e.dataTransfer.files[0]);
  }

  return (
    <div
      className={`relative border border-dashed border-slate-700 hover:border-indigo-500/60 bg-slate-900/50 hover:bg-indigo-500/5 rounded-2xl text-center cursor-pointer transition-all duration-500 ease-out group ${
        compact ? "px-6 py-4" : "px-10 py-10"
      }`}
      onClick={() => inputRef.current.click()}
      onDrop={handleDrop}
      onDragOver={(e) => e.preventDefault()}
    >
      <input
        ref={inputRef}
        type="file"
        accept="image/*"
        className="hidden"
        onChange={(e) => handleFile(e.target.files[0])}
      />

      {preview ? (
        <div className={`flex items-center gap-4 ${compact ? "flex-row justify-start" : "flex-col"}`}>
          <img
            src={preview}
            alt="Preview"
            className={`rounded-xl object-contain shadow-xl ring-1 ring-white/10 transition-all duration-500 ${
              compact ? "h-14 w-14" : "max-h-48 mx-auto"
            }`}
          />
          <div className="text-left">
            {isLoading ? (
              <div className="flex items-center gap-2 text-indigo-400 text-sm">
                <div className="w-3.5 h-3.5 border-2 border-indigo-400 border-t-transparent rounded-full animate-spin" />
                Analyzing image...
              </div>
            ) : (
              <div>
                <p className="text-slate-300 text-sm font-medium">Image uploaded</p>
                <p className="text-slate-500 text-xs mt-0.5">Click to search with a different image</p>
              </div>
            )}
          </div>
        </div>
      ) : (
        <div className="flex flex-col items-center gap-3">
          <div className="w-12 h-12 rounded-xl bg-indigo-500/10 border border-indigo-500/20 flex items-center justify-center text-xl group-hover:scale-110 transition-transform duration-300">
            🔍
          </div>
          <div>
            <p className="text-white font-medium text-sm">Drop a product image here</p>
            <p className="text-slate-500 text-xs mt-1">or click to browse · JPG, PNG</p>
          </div>
          {!compact && (
            <div className="flex gap-2 mt-1">
              {["Shoes", "Clothing", "Bags", "Watches"].map(tag => (
                <span key={tag} className="text-xs text-slate-600 bg-slate-800 border border-slate-700 px-2.5 py-1 rounded-full">
                  {tag}
                </span>
              ))}
            </div>
          )}
        </div>
      )}
    </div>
  );
}
