"use client";

import { useState } from "react";
import { PDFDocument, StandardFonts, rgb } from "pdf-lib";

export default function PageNumbersPDF() {
  const [file, setFile] = useState<File | null>(null);
  const [loading, setLoading] = useState(false);

  async function handleAddPageNumbers() {
    if (!file) {
      alert("Please select a PDF.");
      return;
    }

    try {
      setLoading(true);

      const bytes = await file.arrayBuffer();

      const pdfDoc = await PDFDocument.load(bytes);

      const font = await pdfDoc.embedFont(
        StandardFonts.Helvetica
      );

      const pages = pdfDoc.getPages();

      pages.forEach((page, index) => {
        const { width } = page.getSize();

        page.drawText(`${index + 1}`, {
          x: width - 50,
          y: 20,
          size: 12,
          font,
          color: rgb(0, 0, 0),
        });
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
      a.download = "page-numbered.pdf";
      a.click();

      URL.revokeObjectURL(url);

      alert("Page numbers added successfully!");

    } catch (err) {
      console.error(err);
      alert("Failed to add page numbers.");

    } finally {
      setLoading(false);
    }
  }


  return (
    <main className="min-h-screen bg-gray-950 px-6 py-20 text-white">

      <div className="mx-auto max-w-4xl">

        <h1 className="text-5xl font-bold">
          Add{" "}
          <span className="text-cyan-400">
            Page Numbers
          </span>
        </h1>

        <p className="mt-4 text-gray-400">
          Add page numbers to every page in your PDF.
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


          <button
            onClick={handleAddPageNumbers}
            disabled={loading}
            className="rounded-xl bg-cyan-500 px-8 py-3 font-bold text-black hover:bg-cyan-600 disabled:opacity-50"
          >
            {loading
              ? "Processing..."
              : "Add Page Numbers"}
          </button>


        </div>

      </div>

    </main>
  );
}