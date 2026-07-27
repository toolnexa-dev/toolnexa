"use client";

import { useState } from "react";
import { PDFDocument, StandardFonts, rgb, degrees } from "pdf-lib";

export default function WatermarkPDFPage() {
  const [file, setFile] = useState<File | null>(null);
  const [watermark, setWatermark] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleWatermark() {
    if (!file) {
      alert("Please select a PDF.");
      return;
    }

    if (!watermark.trim()) {
      alert("Enter watermark text.");
      return;
    }

    try {
      setLoading(true);

      const bytes = await file.arrayBuffer();

      const pdfDoc = await PDFDocument.load(bytes);

      const font = await pdfDoc.embedFont(
        StandardFonts.HelveticaBold
      );

      const pages = pdfDoc.getPages();


      pages.forEach((page) => {
        const { width, height } = page.getSize();

        page.drawText(watermark, {
          x: width / 4,
          y: height / 2,
          size: 40,
          font,
          color: rgb(0.8, 0.8, 0.8),
          opacity: 0.35,
          rotate: degrees(45),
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
      a.download = "watermarked.pdf";

      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);


      URL.revokeObjectURL(url);


      alert("Watermark added successfully!");

    } catch (err) {

      console.error(err);

      alert("Failed to add watermark.");

    } finally {

      setLoading(false);

    }
  }


  return (
    <main className="min-h-screen bg-gray-950 px-6 py-20 text-white">

      <div className="mx-auto max-w-4xl">

        <h1 className="text-5xl font-bold">
          Watermark{" "}
          <span className="text-cyan-400">
            PDF
          </span>
        </h1>


        <p className="mt-4 text-gray-400">
          Add a text watermark to every page.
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
            placeholder="Enter watermark text"
            value={watermark}
            onChange={(e) =>
              setWatermark(e.target.value)
            }
            className="w-full rounded-lg bg-slate-800 p-3"
          />


          <button
            onClick={handleWatermark}
            disabled={loading}
            className="mt-8 rounded-xl bg-cyan-500 px-8 py-3 font-bold text-black hover:bg-cyan-600 disabled:opacity-50"
          >
            {loading
              ? "Processing..."
              : "Add Watermark"}
          </button>


        </div>

      </div>

    </main>
  );
}