"use client";

import { useState } from "react";
import { PDFDocument } from "pdf-lib";

export default function SplitPDFPage() {
  const [file, setFile] = useState<File | null>(null);
  const [pageNumber, setPageNumber] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSplit = async () => {
    if (!file) {
      alert("Please select a PDF file.");
      return;
    }

    if (!pageNumber) {
      alert("Please enter a page number.");
      return;
    }

    try {
      setLoading(true);

      const bytes = await file.arrayBuffer();

      const pdf = await PDFDocument.load(bytes);

      const pageIndex = Number(pageNumber) - 1;

      if (
        pageIndex < 0 ||
        pageIndex >= pdf.getPageCount()
      ) {
        alert("Invalid page number.");
        return;
      }


      const newPdf = await PDFDocument.create();


      const [page] = await newPdf.copyPages(
        pdf,
        [pageIndex]
      );

      newPdf.addPage(page);


      const pdfBytes = await newPdf.save();


      const blob = new Blob(
        [new Uint8Array(pdfBytes)],
        {
          type: "application/pdf",
        }
      );


      const url = URL.createObjectURL(blob);


      const link = document.createElement("a");

      link.href = url;
      link.download = `page-${pageNumber}.pdf`;


      document.body.appendChild(link);

      link.click();

      document.body.removeChild(link);


      URL.revokeObjectURL(url);


      alert("PDF page split successfully!");

    } catch (err) {

      console.error(err);

      alert("Error while splitting PDF.");

    } finally {

      setLoading(false);

    }
  };


  return (
    <main className="min-h-screen bg-gray-950 px-6 py-20 text-white">

      <div className="mx-auto max-w-4xl">

        <h1 className="text-5xl font-bold">
          Split{" "}
          <span className="text-cyan-400">
            PDF
          </span>
        </h1>


        <p className="mt-4 text-gray-400">
          Extract one page from a PDF document.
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
            type="number"
            placeholder="Enter page number"
            value={pageNumber}
            onChange={(e) =>
              setPageNumber(e.target.value)
            }
            className="w-full rounded-lg bg-slate-800 p-3 text-white outline-none"
          />


          <button
            onClick={handleSplit}
            disabled={loading}
            className="mt-8 rounded-xl bg-cyan-500 px-8 py-3 font-bold text-black hover:bg-cyan-600 disabled:opacity-50"
          >
            {loading
              ? "Splitting..."
              : "Split PDF"}
          </button>


        </div>

      </div>

    </main>
  );
}