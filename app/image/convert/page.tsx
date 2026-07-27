"use client";

import { useState } from "react";

export default function ImageConverterPage() {
  const [file, setFile] = useState<File | null>(null);
  const [format, setFormat] = useState("image/png");
  const [loading, setLoading] = useState(false);

  const handleConvert = async () => {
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
        canvas.width = img.width;
        canvas.height = img.height;

        const ctx = canvas.getContext("2d");

        if (!ctx) {
          alert("Canvas not supported.");
          setLoading(false);
          return;
        }

        ctx.drawImage(img, 0, 0);

        canvas.toBlob(
          (blob) => {
            if (!blob) {
              alert("Conversion failed.");
              setLoading(false);
              return;
            }

            const extension =
              format === "image/png"
                ? "png"
                : format === "image/webp"
                ? "webp"
                : "jpg";

            const url = URL.createObjectURL(blob);

            const link = document.createElement("a");
            link.href = url;
            link.download = `converted.${extension}`;
            link.click();

            URL.revokeObjectURL(url);

            alert("Image converted successfully!");
            setLoading(false);
          },
          format,
          0.95
        );
      };

      img.onerror = () => {
        alert("Failed to load image.");
        setLoading(false);
      };
    } catch (error) {
      console.error(error);
      alert("Something went wrong.");
      setLoading(false);
    }
  };

  return (
    <main className="min-h-screen bg-gray-950 px-6 py-20 text-white">
      <div className="mx-auto max-w-4xl">

        <h1 className="text-5xl font-bold">
          Image <span className="text-cyan-400">Converter</span>
        </h1>

        <p className="mt-4 text-gray-400">
          Convert JPG, PNG and WEBP images instantly.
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

          <select
            value={format}
            onChange={(e) => setFormat(e.target.value)}
            className="mb-8 w-full rounded-lg bg-slate-800 p-3"
          >
            <option value="image/png">PNG</option>
            <option value="image/jpeg">JPG</option>
            <option value="image/webp">WEBP</option>
          </select>

          <button
            onClick={handleConvert}
            disabled={loading}
            className="rounded-xl bg-cyan-500 px-8 py-3 font-bold hover:bg-cyan-600 disabled:opacity-50"
          >
            {loading ? "Converting..." : "Convert Image"}
          </button>

        </div>

      </div>
    </main>
  );
}