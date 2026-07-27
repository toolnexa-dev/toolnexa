"use client";

import { useState } from "react";

export default function PDFToImagePage() {
  const [file, setFile] = useState<File | null>(null);
  const [images, setImages] = useState<string[]>([]);
  const [loading, setLoading] = useState(false);

  const handleConvert = async () => {
    if (!file) {
      alert("Please select a PDF file.");
      return;
    }

    try {
      setLoading(true);
      setImages([]);

      // Load pdf.js only in browser
      const pdfjsLib = (await import("../../lib/pdf-worker")).default;

      if (!pdfjsLib) {
        alert("PDF library failed to load.");
        return;
      }

      const arrayBuffer = await file.arrayBuffer();

      const pdf = await pdfjsLib.getDocument({
        data: arrayBuffer,
      }).promise;

      const outputImages: string[] = [];

      for (let i = 1; i <= pdf.numPages; i++) {
        const page = await pdf.getPage(i);

        const viewport = page.getViewport({
          scale: 2,
        });

        const canvas = document.createElement("canvas");
        const context = canvas.getContext("2d");

        if (!context) continue;

        canvas.width = viewport.width;
        canvas.height = viewport.height;

        await page.render({
          canvas,
          canvasContext: context,
          viewport,
        }).promise;

        outputImages.push(canvas.toDataURL("image/png"));
      }

      setImages(outputImages);
    } catch (err) {
      console.error(err);
      alert("Failed to convert PDF.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="min-h-screen bg-gray-950 px-6 py-20 text-white">
      <div className="mx-auto max-w-4xl">
        <h1 className="text-5xl font-bold">
          PDF <span className="text-cyan-400">to Image</span>
        </h1>

        <p className="mt-4 text-gray-400">
          Convert every page of a PDF into high-quality PNG images.
        </p>

        <div className="mt-10 rounded-2xl border-2 border-dashed border-cyan-500 p-10 text-center">
          <input
            type="file"
            accept=".pdf"
            className="mx-auto block"
            onChange={(e) => {
              if (e.target.files) {
                setFile(e.target.files[0]);
              }
            }}
          />

          {file && (
            <p className="mt-6 font-semibold text-cyan-400">
              {file.name}
            </p>
          )}

          <button
            onClick={handleConvert}
            disabled={loading}
            className="mt-8 rounded-xl bg-cyan-500 px-8 py-3 font-bold text-black hover:bg-cyan-600 disabled:opacity-50"
          >
            {loading ? "Converting..." : "Convert PDF"}
          </button>

          {images.length > 0 && (
            <div className="mt-10 grid gap-6">
              {images.map((image, index) => (
                <div
                  key={index}
                  className="rounded-xl bg-slate-800 p-4"
                >
                  <img
                    src={image}
                    alt={`Page ${index + 1}`}
                    className="mx-auto rounded-lg"
                  />

                  <a
                    href={image}
                    download={`page-${index + 1}.png`}
                    className="mt-4 inline-block rounded-lg bg-cyan-500 px-5 py-2 font-bold text-black"
                  >
                    Download Page {index + 1}
                  </a>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </main>
  );
}