"use client";

import { useState } from "react";

export default function PDFUnlockPage() {
  const [file, setFile] = useState<File | null>(null);
  const [loading, setLoading] = useState(false);

  const handleUnlock = async () => {
    if (!file) {
      alert("Please select a PDF.");
      return;
    }

    setLoading(true);

    setTimeout(() => {
      setLoading(false);
      alert("PDF Unlock backend will be connected next.");
    }, 1000);
  };

  return (
    <main className="min-h-screen bg-gray-950 px-6 py-20 text-white">
      <div className="mx-auto max-w-4xl">

        <h1 className="text-5xl font-bold">
          PDF <span className="text-cyan-400">Unlock</span>
        </h1>

        <p className="mt-4 text-gray-400">
          Remove password protection from your PDF.
        </p>

        <div className="mt-10 rounded-2xl border-2 border-dashed border-cyan-500 p-10 text-center">

          <input
            type="file"
            accept=".pdf"
            className="mx-auto block"
            onChange={(e) => {
              if (e.target.files) {
                setFile(e.target.files[0]);
              }
            }}
          />

          {file && (
            <p className="mt-6 font-semibold text-cyan-400">
              {file.name}
            </p>
          )}

          <button
            onClick={handleUnlock}
            disabled={loading}
            className="mt-8 rounded-xl bg-cyan-500 px-8 py-3 font-bold text-black hover:bg-cyan-600 disabled:opacity-50"
          >
            {loading ? "Unlocking..." : "Unlock PDF"}
          </button>

        </div>

      </div>
    </main>
  );
}