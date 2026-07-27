"use client";

import { useState } from "react";
import { PDFDocument } from "pdf-lib";

export default function PDFInfoPage() {
  const [file, setFile] = useState<File | null>(null);
  const [loading, setLoading] = useState(false);
  const [info, setInfo] = useState<any>(null);

  async function handleReadInfo() {
    if (!file) {
      alert("Please select a PDF.");
      return;
    }

    try {
      setLoading(true);

      const bytes = await file.arrayBuffer();

      const pdfDoc = await PDFDocument.load(bytes);

      const pages = pdfDoc.getPages();

      setInfo({
        fileName: file.name,
        fileSize: (file.size / 1024).toFixed(2) + " KB",
        totalPages: pdfDoc.getPageCount(),
        title: pdfDoc.getTitle() || "Not Available",
        author: pdfDoc.getAuthor() || "Not Available",
        subject: pdfDoc.getSubject() || "Not Available",
        creator: pdfDoc.getCreator() || "Not Available",
        producer: pdfDoc.getProducer() || "Not Available",
        keywords: pdfDoc.getKeywords() || "Not Available",
        pageWidth: pages[0]?.getWidth(),
        pageHeight: pages[0]?.getHeight(),
      });
    } catch (err) {
      console.error(err);
      alert("Unable to read PDF.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <main className="min-h-screen bg-gray-950 px-6 py-20 text-white">
      <div className="mx-auto max-w-5xl">

        <h1 className="text-5xl font-bold">
          PDF <span className="text-cyan-400">Info</span>
        </h1>

        <p className="mt-4 text-gray-400">
          View PDF document information and properties.
        </p>

        <div className="mt-10 rounded-2xl border-2 border-dashed border-cyan-500 p-10 text-center">

          <input
            type="file"
            accept=".pdf"
            className="mx-auto mb-6 block"
            onChange={(e) => {
              if (e.target.files) {
                setFile(e.target.files[0]);
                setInfo(null);
              }
            }}
          />

          {file && (
            <p className="mb-6 text-cyan-400">
              {file.name}
            </p>
          )}

          <button
            onClick={handleReadInfo}
            disabled={loading}
            className="rounded-xl bg-cyan-500 px-8 py-3 font-bold hover:bg-cyan-600 disabled:opacity-50"
          >
            {loading ? "Reading..." : "Show PDF Info"}
          </button>

        </div>

        {info && (
          <div className="mt-10 rounded-2xl bg-slate-900 p-8 border border-gray-800">
            <h2 className="mb-6 text-3xl font-bold">
              Document Information
            </h2>

            <div className="grid gap-4 md:grid-cols-2">

              <p><b>File Name:</b> {info.fileName}</p>
              <p><b>File Size:</b> {info.fileSize}</p>

              <p><b>Total Pages:</b> {info.totalPages}</p>

              <p><b>Page Size:</b> {info.pageWidth} × {info.pageHeight}</p>

              <p><b>Title:</b> {info.title}</p>

              <p><b>Author:</b> {info.author}</p>

              <p><b>Subject:</b> {info.subject}</p>

              <p><b>Creator:</b> {info.creator}</p>

              <p><b>Producer:</b> {info.producer}</p>

              <p><b>Keywords:</b> {info.keywords}</p>

            </div>

          </div>
        )}

      </div>
    </main>
  );
}