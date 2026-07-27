"use client";

import { useState } from "react";
import imageCompression from "browser-image-compression";

export default function ImageCompressPage() {
  const [file, setFile] = useState<File | null>(null);
  const [quality, setQuality] = useState(80);
  const [loading, setLoading] = useState(false);

  const handleCompress = async () => {
    if (!file) {
      alert("Please select an image.");
      return;
    }

    try {
      setLoading(true);

      const options = {
        maxSizeMB: 1,
        maxWidthOrHeight: 1920,
        useWebWorker: true,
        initialQuality: quality / 100,
      };

      const compressedFile = await imageCompression(file, options);

      const url = URL.createObjectURL(compressedFile);

      const link = document.createElement("a");
      link.href = url;
      link.download = `compressed-${file.name}`;
      link.click();

      URL.revokeObjectURL(url);

      alert("Image compressed successfully!");
    } catch (error) {
      console.error(error);
      alert("Failed to compress image.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="min-h-screen bg-gray-950 px-6 py-20 text-white">
      <div className="mx-auto max-w-4xl">
        <h1 className="text-5xl font-bold">
          Compress <span className="text-cyan-400">Image</span>
        </h1>

        <p className="mt-4 text-gray-400">
          Reduce image size while maintaining good quality.
        </p>

        <div className="mt-10 rounded-2xl border-2 border-dashed border-cyan-500 p-10 text-center">
          <input
            type="file"
            accept="image/png,image/jpeg,image/webp"
            className="mx-auto mb-6 block"
            onChange={(e) => {
              if (e.target.files) {
                setFile(e.target.files[0]);
              }
            }}
          />

          {file && (
            <p className="mb-6 text-cyan-400">
              {file.name}
            </p>
          )}

          <label className="mb-2 block text-left">
            Quality: {quality}%
          </label>

          <input
            type="range"
            min="10"
            max="100"
            value={quality}
            onChange={(e) => setQuality(Number(e.target.value))}
            className="mb-8 w-full"
          />

          <button
            onClick={handleCompress}
            disabled={loading}
            className="rounded-xl bg-cyan-500 px-8 py-3 font-bold hover:bg-cyan-600 disabled:opacity-50"
          >
            {loading ? "Compressing..." : "Compress Image"}
          </button>
        </div>
      </div>
    </main>
  );
}