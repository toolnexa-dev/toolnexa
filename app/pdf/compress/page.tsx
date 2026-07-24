"use client";

import { useState } from "react";

export default function CompressPDFPage() {
  const [file, setFile] = useState<File | null>(null);
  const [quality, setQuality] = useState("screen");

  const handleCompress = async () => {
    if (!file) {
      alert("Please select a PDF file.");
      return;
    }

    try {
      const formData = new FormData();
      formData.append("file", file);
      formData.append("quality", quality);

      const response = await fetch("/api/compress-pdf", {
        method: "POST",
        body: formData,
      });

      const result = await response.json();

      if (result.success) {
        alert(
          `API Working!\n\nFile: ${result.filename}\nQuality: ${result.quality}`
        );
      } else {
        alert(result.error || "Compression failed.");
      }
    } catch (error) {
      console.error(error);
      alert("Something went wrong.");
    }
  };

  return (
    <main className="min-h-screen bg-gray-950 px-6 py-20 text-white">
      <div className="mx-auto max-w-4xl">
        <h1 className="text-5xl font-bold">
          Compress <span className="text-cyan-400">PDF</span>
        </h1>

        <p className="mt-4 text-gray-400">
          Reduce PDF file size while maintaining quality.
        </p>

        <div className="mt-10 rounded-2xl border-2 border-dashed border-cyan-500 p-10 text-center">
          <input
            type="file"
            accept=".pdf"
            onChange={(e) => {
              if (e.target.files) {
                setFile(e.target.files[0]);
              }
            }}
            className="mb-6 block mx-auto"
          />

          {file && (
            <p className="mb-6 text-cyan-400">
              {file.name}
            </p>
          )}

          <label className="mb-2 block text-left font-semibold">
            Compression Quality
          </label>

          <select
            value={quality}
            onChange={(e) => setQuality(e.target.value)}
            className="w-full rounded-lg bg-slate-800 p-3 text-white"
          >
            <option value="screen">Low (Maximum Compression)</option>
            <option value="ebook">Medium</option>
            <option value="printer">High Quality</option>
          </select>

          <button
            onClick={handleCompress}
            className="mt-8 rounded-xl bg-cyan-500 px-8 py-3 font-bold hover:bg-cyan-600"
          >
            Compress PDF
          </button>
        </div>
      </div>
    </main>
  );
}