"use client";

import { useState } from "react";
import { PDFDocument, degrees } from "pdf-lib";

export default function RotatePDFPage() {
  const [file, setFile] = useState<File | null>(null);
  const [rotation, setRotation] = useState(90);
  const [loading, setLoading] = useState(false);

  const handleRotate = async () => {
    if (!file) {
      alert("Please select a PDF file.");
      return;
    }

    try {
      setLoading(true);

      const bytes = await file.arrayBuffer();

      const pdfDoc = await PDFDocument.load(bytes);

      const pages = pdfDoc.getPages();

      pages.forEach((page) => {
        page.setRotation(degrees(rotation));
      });


      const pdfBytes = await pdfDoc.save();

      const blob = new Blob(
        [new Uint8Array(pdfBytes)],
        {
          type: "application/pdf",
        }
      );


      const url = URL.createObjectURL(blob);

      const a = document.createElement("a");

      a.href = url;
      a.download = "rotated.pdf";

      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);

      URL.revokeObjectURL(url);

      alert("PDF rotated successfully!");

    } catch (err) {
      console.error(err);
      alert("Failed to rotate PDF.");

    } finally {
      setLoading(false);
    }
  };


  return (
    <main className="min-h-screen bg-gray-950 px-6 py-20 text-white">

      <div className="mx-auto max-w-4xl">

        <h1 className="text-5xl font-bold">
          Rotate{" "}
          <span className="text-cyan-400">
            PDF
          </span>
        </h1>

        <p className="mt-4 text-gray-400">
          Rotate every page in your PDF.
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
            Rotation
          </label>


          <select
            value={rotation}
            onChange={(e) =>
              setRotation(Number(e.target.value))
            }
            className="w-full rounded-lg bg-slate-800 p-3"
          >
            <option value={90}>90°</option>
            <option value={180}>180°</option>
            <option value={270}>270°</option>
          </select>


          <button
            onClick={handleRotate}
            disabled={loading}
            className="mt-8 rounded-xl bg-cyan-500 px-8 py-3 font-bold text-black hover:bg-cyan-600 disabled:opacity-50"
          >
            {loading
              ? "Rotating..."
              : "Rotate PDF"}
          </button>


        </div>

      </div>

    </main>
  );
}