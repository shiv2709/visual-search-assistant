import { useRef, useState } from "react";

export default function UploadZone({ onImageSelected, isLoading }) {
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
      className="relative border border-dashed border-slate-700 hover:border-indigo-500/60 bg-slate-900/50 hover:bg-indigo-500/5 rounded-3xl p-10 text-center cursor-pointer transition-all duration-300 group"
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
        <div className="flex flex-col items-center gap-4">
          <img
            src={preview}
            alt="Preview"
            className="mx-auto max-h-52 rounded-2xl object-contain shadow-2xl ring-1 ring-white/10"
          />
          {isLoading ? (
            <div className="flex items-center gap-2.5 text-indigo-400 text-sm">
              <div className="w-4 h-4 border-2 border-indigo-400 border-t-transparent rounded-full animate-spin" />
              Analyzing image...
            </div>
          ) : (
            <p className="text-slate-500 text-sm">Click to search with a different image</p>
          )}
        </div>
      ) : (
        <div className="flex flex-col items-center gap-4">
          <div className="w-14 h-14 rounded-2xl bg-indigo-500/10 border border-indigo-500/20 flex items-center justify-center text-2xl group-hover:scale-110 transition-transform duration-300">
            🔍
          </div>
          <div>
            <p className="text-white font-medium text-base">Drop a product image here</p>
            <p className="text-slate-500 text-sm mt-1">or click to browse · JPG, PNG</p>
          </div>
          <div className="flex gap-2 mt-1">
            {["Shoes", "Clothing", "Bags", "Watches"].map(tag => (
              <span key={tag} className="text-xs text-slate-600 bg-slate-800 border border-slate-700 px-2.5 py-1 rounded-full">
                {tag}
              </span>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}