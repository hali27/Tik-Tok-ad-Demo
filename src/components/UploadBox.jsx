import { useState, useRef } from "react";

export default function UploadBox({ setImage }) {
  const [preview, setPreview] = useState(null);
  const dropRef = useRef(null);

  const handleFile = (file) => {
    if (!file) return;
    const url = URL.createObjectURL(file);
    setImage(url);
    setPreview(url);
  };

  const handleInputChange = (e) => {
    handleFile(e.target.files[0]);
  };

  const handleDragOver = (e) => {
    e.preventDefault();
    dropRef.current.classList.add("border-blue-500");
  };

  const handleDragLeave = () => {
    dropRef.current.classList.remove("border-blue-500");
  };

  const handleDrop = (e) => {
    e.preventDefault();
    dropRef.current.classList.remove("border-blue-500");
    const file = e.dataTransfer.files[0];
    handleFile(file);
  };

  return (
    <div
      ref={dropRef}
      onDragOver={handleDragOver}
      onDragLeave={handleDragLeave}
      onDrop={handleDrop}
      className="border border-gray-700 rounded-xl p-6 bg-gray-900 transition-all duration-200 hover:border-gray-500 cursor-pointer animate-fadeIn"
    >
      <label className="block text-sm mb-3 text-gray-300">
        Upload Ad Image
      </label>

      {/* Upload Area */}
      <div className="flex flex-col items-center justify-center text-center">
        {!preview ? (
          <>
            <div className="w-full py-10 border-2 border-dashed border-gray-700 rounded-lg text-gray-500">
              Drag & drop or click to upload
            </div>
          </>
        ) : (
          <div className="w-full">
            <img
              src={preview}
              alt="preview"
              className="w-full h-40 object-cover rounded-lg border border-gray-700"
            />
            <p className="text-xs text-gray-500 mt-2">Preview loaded</p>
          </div>
        )}

        <input
          type="file"
          accept="image/*"
          onChange={handleInputChange}
          className="mt-4 text-sm"
        />
      </div>
    </div>
  );
}

  