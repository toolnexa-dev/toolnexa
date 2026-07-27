"use client";

import { useRef, useState } from "react";
import QRCode from "react-qr-code";

export default function QRGeneratorPage() {
  const [text, setText] = useState("https://toolnexa.com");
  const qrRef = useRef<HTMLDivElement>(null);

  const downloadQR = () => {
    const svg = qrRef.current?.querySelector("svg");

    if (!svg) {
      alert("QR Code not found.");
      return;
    }

    const svgData = new XMLSerializer().serializeToString(svg);

    const canvas = document.createElement("canvas");
    const ctx = canvas.getContext("2d");

    if (!ctx) {
      alert("Canvas not supported.");
      return;
    }

    const img = new Image();

    const blob = new Blob([svgData], {
      type: "image/svg+xml;charset=utf-8",
    });

    const url = URL.createObjectURL(blob);

    img.onload = () => {
      canvas.width = 500;
      canvas.height = 500;

      ctx.fillStyle = "#ffffff";
      ctx.fillRect(0, 0, 500, 500);

      ctx.drawImage(img, 0, 0, 500, 500);

      URL.revokeObjectURL(url);

      const png = canvas.toDataURL("image/png");

      const link = document.createElement("a");
      link.href = png;
      link.download = "toolnexa-qr.png";
      link.click();
    };

    img.src = url;
  };

  return (
    <main className="min-h-screen bg-gray-950 px-6 py-20 text-white">
      <div className="mx-auto max-w-4xl">

        <h1 className="text-5xl font-bold">
          QR Code <span className="text-cyan-400">Generator</span>
        </h1>

        <p className="mt-4 text-gray-400">
          Generate QR codes from text, URLs, phone numbers, emails and more.
        </p>

        <div className="mt-10 rounded-2xl border-2 border-dashed border-cyan-500 p-10">

          <label className="mb-2 block font-semibold">
            Text / URL
          </label>

          <textarea
            rows={4}
            value={text}
            onChange={(e) => setText(e.target.value)}
            placeholder="Enter text or URL..."
            className="w-full rounded-xl bg-slate-800 p-4 outline-none"
          />

          <div
            ref={qrRef}
            className="mt-10 flex justify-center rounded-xl bg-white p-8"
          >
            <QRCode
              value={text || "ToolNexa"}
              size={250}
            />
          </div>

          <button
            onClick={downloadQR}
            className="mt-10 w-full rounded-xl bg-cyan-500 py-4 text-lg font-bold text-black hover:bg-cyan-600"
          >
            Download QR Code
          </button>

        </div>
      </div>
    </main>
  );
}