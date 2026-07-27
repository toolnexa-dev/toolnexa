"use client";

import { useState } from "react";
import { PDFDocument } from "pdf-lib";

export default function MergePDFPage() {
  const [files, setFiles] = useState<File[]>([]);
  const [loading, setLoading] = useState(false);

  function handleFileChange(e: React.ChangeEvent<HTMLInputElement>) {
    if (!e.target.files) return;

    setFiles(Array.from(e.target.files));
  }

  async function handleMerge() {
    if (files.length < 2) {
      alert("Please select at least 2 PDF files.");
      return;
    }

    try {
      setLoading(true);

      const mergedPdf = await PDFDocument.create();

      for (const file of files) {
        const bytes = await file.arrayBuffer();

        const pdf = await PDFDocument.load(bytes);

        const pages = await mergedPdf.copyPages(
          pdf,
          pdf.getPageIndices()
        );

        pages.forEach((page) => mergedPdf.addPage(page));
      }

      const pdfBytes = await mergedPdf.save();

      const blob = new Blob(
        [pdfBytes.buffer as ArrayBuffer],
        {
          type: "application/pdf",
        }
      );

      const url = URL.createObjectURL(blob);

      const a = document.createElement("a");
      a.href = url;
      a.download = "merged.pdf";

      document.body.appendChild(a);
      a.click();

      document.body.removeChild(a);
      URL.revokeObjectURL(url);

      alert("PDF merged successfully!");

    } catch (err) {
      console.error(err);
      alert("Failed to merge PDF.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <main className="min-h-screen bg-slate-950 text-white px-6 py-20">
      <div className="mx-auto max-w-3xl">

        <h1 className="text-4xl font-bold">
          Merge PDF
        </h1>

        <p className="mt-3 text-gray-400">
          Combine multiple PDF files into one document.
        </p>

        <div className="mt-10 rounded-2xl border-2 border-dashed border-cyan-500 p-10">

          <input
            type="file"
            accept="application/pdf"
            multiple
            onChange={handleFileChange}
            className="block w-full"
          />

          {files.length > 0 && (
            <div className="mt-8">
              <h2 className="mb-3 font-semibold">
                Selected Files
              </h2>

              <ul className="space-y-2">
                {files.map((file, index) => (
                  <li
                    key={index}
                    className="rounded-lg bg-slate-800 p-3"
                  >
                    {file.name}
                  </li>
                ))}
              </ul>
            </div>
          )}

          <button
            onClick={handleMerge}
            disabled={loading}
            className="mt-8 rounded-xl bg-cyan-500 px-8 py-3 font-bold text-black hover:bg-cyan-400 disabled:opacity-50"
          >
            {loading ? "Merging..." : "Merge PDF"}
          </button>

        </div>

      </div>
    </main>
  );
}