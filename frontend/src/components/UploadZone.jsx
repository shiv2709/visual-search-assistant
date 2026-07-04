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
      className="border-2 border-dashed border-indigo-400 rounded-2xl p-10 text-center cursor-pointer hover:border-indigo-600 transition"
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
        <img
          src={preview}
          alt="Preview"
          className="mx-auto max-h-64 rounded-xl object-contain"
        />
      ) : (
        <div className="text-indigo-400">
          <p className="text-4xl mb-3">📷</p>
          <p className="text-lg font-medium">Drop an image or click to upload</p>
          <p className="text-sm mt-1 text-gray-400">JPG, PNG supported</p>
        </div>
      )}

      {isLoading && (
        <p className="mt-4 text-indigo-500 font-medium animate-pulse">
          Searching for similar products...
        </p>
      )}
    </div>
  );
}