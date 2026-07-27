"use client";

import { useState } from "react";
import { PDFDocument } from "pdf-lib";

export default function ExtractPDFPage() {
  const [file, setFile] = useState<File | null>(null);
  const [pages, setPages] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleExtract() {
    if (!file) {
      alert("Please select a PDF.");
      return;
    }

    if (!pages.trim()) {
      alert("Enter page numbers (Example: 1,3,5)");
      return;
    }

    try {
      setLoading(true);

      const bytes = await file.arrayBuffer();

      const sourcePdf = await PDFDocument.load(bytes);

      const newPdf = await PDFDocument.create();

      const totalPages = sourcePdf.getPageCount();

      const selectedPages = pages
        .split(",")
        .map((p) => Number(p.trim()))
        .filter(
          (p) =>
            !isNaN(p) &&
            p >= 1 &&
            p <= totalPages
        );

      if (selectedPages.length === 0) {
        alert("No valid page numbers.");
        setLoading(false);
        return;
      }

      for (const pageNo of selectedPages) {
        const [copiedPage] = await newPdf.copyPages(
          sourcePdf,
          [pageNo - 1]
        );

        newPdf.addPage(copiedPage);
      }

      const pdfBytes = await newPdf.save();

      const blob = new Blob(
        [new Uint8Array(pdfBytes)],
        {
          type: "application/pdf",
        }
      );

      const url = URL.createObjectURL(blob);

      const a = document.createElement("a");

      a.href = url;
      a.download = "Extracted-Pages.pdf";
      a.click();

      URL.revokeObjectURL(url);

      alert("Pages extracted successfully!");

    } catch (err) {
      console.error(err);
      alert("Something went wrong.");

    } finally {
      setLoading(false);
    }
  }

  return (
    <main className="min-h-screen bg-gray-950 px-6 py-20 text-white">

      <div className="mx-auto max-w-4xl">

        <h1 className="text-5xl font-bold">
          Extract{" "}
          <span className="text-cyan-400">
            PDF Pages
          </span>
        </h1>

        <p className="mt-4 text-gray-400">
          Extract selected pages into a new PDF.
        </p>


        <div className="mt-10 rounded-2xl border-2 border-dashed border-cyan-500 p-10 text-center">

          <input
            type="file"
            accept=".pdf"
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


          <input
            type="text"
            placeholder="Example: 1,3,5"
            value={pages}
            onChange={(e) =>
              setPages(e.target.value)
            }
            className="w-full rounded-lg bg-slate-800 p-3"
          />


          <button
            onClick={handleExtract}
            disabled={loading}
            className="mt-8 rounded-xl bg-cyan-500 px-8 py-3 font-bold text-black hover:bg-cyan-600 disabled:opacity-50"
          >
            {loading
              ? "Extracting..."
              : "Extract Pages"}
          </button>

        </div>

      </div>

    </main>
  );
}