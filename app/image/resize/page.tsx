"use client";

import { useState } from "react";

export default function ImageResizePage() {
  const [file, setFile] = useState<File | null>(null);
  const [width, setWidth] = useState(800);
  const [height, setHeight] = useState(600);
  const [loading, setLoading] = useState(false);

  const handleResize = async () => {
    if (!file) {
      alert("Please select an image.");
      return;
    }

    try {
      setLoading(true);

      const img = new Image();

      img.src = URL.createObjectURL(file);

      img.onload = () => {
        const canvas = document.createElement("canvas");

        canvas.width = width;
        canvas.height = height;

        const ctx = canvas.getContext("2d");

        if (!ctx) {
          alert("Canvas not supported.");
          setLoading(false);
          return;
        }

        ctx.drawImage(img, 0, 0, width, height);

        canvas.toBlob(
          (blob) => {
            if (!blob) {
              alert("Resize failed.");
              setLoading(false);
              return;
            }

            const url = URL.createObjectURL(blob);

            const link = document.createElement("a");
            link.href = url;
            link.download = `resized-${file.name}`;
            link.click();

            URL.revokeObjectURL(url);

            alert("Image resized successfully!");
            setLoading(false);
          },
          file.type || "image/jpeg",
          0.95
        );
      };
    } catch (error) {
      console.error(error);
      alert("Failed to resize image.");
      setLoading(false);
    }
  };

  return (
    <main className="min-h-screen bg-gray-950 px-6 py-20 text-white">
      <div className="mx-auto max-w-4xl">
        <h1 className="text-5xl font-bold">
          Resize <span className="text-cyan-400">Image</span>
        </h1>

        <p className="mt-4 text-gray-400">
          Resize JPG, PNG and WEBP images instantly.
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

          <div className="grid gap-4 md:grid-cols-2">

            <div>
              <label className="mb-2 block text-left">
                Width (px)
              </label>

              <input
                type="number"
                value={width}
                onChange={(e) => setWidth(Number(e.target.value))}
                className="w-full rounded-lg bg-slate-800 p-3"
              />
            </div>

            <div>
              <label className="mb-2 block text-left">
                Height (px)
              </label>

              <input
                type="number"
                value={height}
                onChange={(e) => setHeight(Number(e.target.value))}
                className="w-full rounded-lg bg-slate-800 p-3"
              />
            </div>

          </div>

          <button
            onClick={handleResize}
            disabled={loading}
            className="mt-8 rounded-xl bg-cyan-500 px-8 py-3 font-bold hover:bg-cyan-600 disabled:opacity-50"
          >
            {loading ? "Resizing..." : "Resize Image"}
          </button>

        </div>
      </div>
    </main>
  );
}