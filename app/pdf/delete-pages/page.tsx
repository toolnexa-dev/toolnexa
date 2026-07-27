"use client";

import { useState } from "react";
import { PDFDocument } from "pdf-lib";

export default function DeletePDFPagesPage() {
  const [file, setFile] = useState<File | null>(null);
  const [pages, setPages] = useState("");
  const [loading, setLoading] = useState(false);

  const handleDeletePages = async () => {
    if (!file) {
      alert("Please select a PDF file.");
      return;
    }

    if (!pages.trim()) {
      alert("Please enter page numbers to delete.");
      return;
    }

    try {
      setLoading(true);

      const bytes = await file.arrayBuffer();
      const pdfDoc = await PDFDocument.load(bytes);

      const totalPages = pdfDoc.getPageCount();

      const deletePages = pages
        .split(",")
        .map((p) => parseInt(p.trim(), 10))
        .filter(
          (p) => !isNaN(p) && p >= 1 && p <= totalPages
        )
        .sort((a, b) => b - a);

      deletePages.forEach((page) => {
        pdfDoc.removePage(page - 1);
      });

      const pdfBytes = await pdfDoc.save();

      const blob = new Blob(
        [new Uint8Array(pdfBytes)],
        {
          type: "application/pdf",
        }
      );

      const url = URL.createObjectURL(blob);

      const link = document.createElement("a");
      link.href = url;
      link.download = "updated.pdf";
      link.click();

      URL.revokeObjectURL(url);

      alert("Pages deleted successfully!");
    } catch (error) {
      console.error(error);
      alert("Failed to delete pages.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="min-h-screen bg-gray-950 px-6 py-20 text-white">
      <div className="mx-auto max-w-4xl">

        <h1 className="text-5xl font-bold">
          Delete{" "}
          <span className="text-cyan-400">
            PDF Pages
          </span>
        </h1>

        <p className="mt-4 text-gray-400">
          Remove unwanted pages from your PDF.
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


          <input
            type="text"
            placeholder="Enter page numbers (e.g. 2,4,7)"
            value={pages}
            onChange={(e) => setPages(e.target.value)}
            className="w-full rounded-lg bg-slate-800 p-3 text-white"
          />


          <button
            onClick={handleDeletePages}
            disabled={loading}
            className="mt-8 rounded-xl bg-cyan-500 px-8 py-3 font-bold text-black hover:bg-cyan-600 disabled:opacity-50"
          >
            {loading
              ? "Processing..."
              : "Delete Pages"}
          </button>

        </div>

      </div>
    </main>
  );
}