"use client";

import { useState } from "react";
import { PDFDocument } from "pdf-lib";

export default function MergePDFPage() {
  const [files, setFiles] = useState<File[]>([]);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files) {
      setFiles(Array.from(e.target.files));
    }
  };

  const handleMerge = async () => {
    if (files.length < 2) {
      alert("Please select at least 2 PDF files.");
      return;
    }

    try {
      const mergedPdf = await PDFDocument.create();

      for (const file of files) {
        const bytes = await file.arrayBuffer();
        const pdf = await PDFDocument.load(bytes);

        const copiedPages = await mergedPdf.copyPages(
          pdf,
          pdf.getPageIndices()
        );

        copiedPages.forEach((page) => {
          mergedPdf.addPage(page);
        });
      }

      const mergedPdfBytes = await mergedPdf.save();

      const blob = new Blob([mergedPdfBytes], {
        type: "application/pdf",
      });

      const url = URL.createObjectURL(blob);

      const link = document.createElement("a");
      link.href = url;
      link.download = "merged.pdf";

      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);

      URL.revokeObjectURL(url);
    } catch (error) {
      console.error(error);
      alert("Error while merging PDFs.");
    }
  };

  return (
    <main className="min-h-screen bg-gray-950 px-6 py-20 text-white">
      <div className="mx-auto max-w-4xl">
        <h1 className="text-5xl font-bold">
          Merge <span className="text-cyan-400">PDF</span>
        </h1>

        <p className="mt-4 text-gray-400">
          Select two or more PDF files to merge.
        </p>

        <div className="mt-10 rounded-2xl border-2 border-dashed border-cyan-500 p-10 text-center">
          <input
            type="file"
            accept=".pdf"
            multiple
            onChange={handleFileChange}
            className="mb-6 block mx-auto"
          />

          <h2 className="text-xl font-semibold mb-4">
            Selected Files
          </h2>

          {files.length === 0 ? (
            <p className="text-gray-400">No PDF selected.</p>
          ) : (
            <ul className="mb-6 space-y-2">
              {files.map((file, index) => (
                <li key={index} className="text-cyan-400">
                  {file.name}
                </li>
              ))}
            </ul>
          )}

          <button
            onClick={handleMerge}
            className="rounded-xl bg-cyan-500 px-8 py-3 font-bold hover:bg-cyan-600 transition"
          >
            Merge PDF
          </button>
        </div>
      </div>
    </main>
  );
}