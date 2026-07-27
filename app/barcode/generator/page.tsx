"use client";

import { useEffect, useRef, useState } from "react";
import JsBarcode from "jsbarcode";

export default function BarcodeGeneratorPage() {
  const [text, setText] = useState("123456789012");
  const svgRef = useRef<SVGSVGElement>(null);

  useEffect(() => {
    if (svgRef.current) {
      JsBarcode(svgRef.current, text || "0", {
        format: "CODE128",
        lineColor: "#000000",
        width: 2,
        height: 100,
        displayValue: true,
        background: "#ffffff",
      });
    }
  }, [text]);

  const downloadBarcode = () => {
    if (!svgRef.current) return;

    const svgData = new XMLSerializer().serializeToString(svgRef.current);

    const canvas = document.createElement("canvas");
    const ctx = canvas.getContext("2d");

    if (!ctx) return;

    const img = new Image();

    const blob = new Blob([svgData], {
      type: "image/svg+xml;charset=utf-8",
    });

    const url = URL.createObjectURL(blob);

    img.onload = () => {
      canvas.width = img.width || 600;
      canvas.height = img.height || 180;

      ctx.fillStyle = "#ffffff";
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      ctx.drawImage(img, 0, 0);

      URL.revokeObjectURL(url);

      const png = canvas.toDataURL("image/png");

      const link = document.createElement("a");
      link.href = png;
      link.download = "barcode.png";
      link.click();
    };

    img.src = url;
  };

  return (
    <main className="min-h-screen bg-gray-950 px-6 py-20 text-white">
      <div className="mx-auto max-w-4xl">
        <h1 className="text-5xl font-bold">
          Barcode <span className="text-cyan-400">Generator</span>
        </h1>

        <p className="mt-4 text-gray-400">
          Generate CODE128 barcodes instantly.
        </p>

        <div className="mt-10 rounded-2xl border-2 border-dashed border-cyan-500 p-10">

          <label className="mb-2 block font-semibold">
            Barcode Text
          </label>

          <input
            type="text"
            value={text}
            onChange={(e) => setText(e.target.value)}
            className="w-full rounded-xl bg-slate-800 p-4 outline-none"
            placeholder="Enter barcode text..."
          />

          <div className="mt-10 flex justify-center rounded-xl bg-white p-8">
            <svg ref={svgRef}></svg>
          </div>

          <button
            onClick={downloadBarcode}
            className="mt-10 w-full rounded-xl bg-cyan-500 py-4 text-lg font-bold text-black hover:bg-cyan-600"
          >
            Download Barcode
          </button>

        </div>
      </div>
    </main>
  );
}