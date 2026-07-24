"use client";

import { useState } from "react";

export default function MergePDFPage() {
  const [files, setFiles] = useState<File[]>([]);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files) {
      setFiles(Array.from(e.target.files));
    }
  };

  const handleMerge = () => {
    if (files.length < 2) {
      alert("Please select at least 2 PDF files.");
      return;
    }

    alert("Great! Next step we will merge your selected PDF files.");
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
            className="mb-6"
          />

          <h2 className="text-xl font-semibold">
            Selected Files
          </h2>

          {files.length === 0 ? (
            <p className="mt-4 text-gray-400">
              No PDF selected.
            </p>
          ) : (
            <ul className="mt-4 space-y-2">
              {files.map((file, index) => (
                <li
                  key={index}
                  className="text-cyan-400"
                >
                  {file.name}
                </li>
              ))}
            </ul>
          )}

          <button
            onClick={handleMerge}
            className="mt-8 rounded-xl bg-cyan-500 px-8 py-3 font-bold hover:bg-cyan-600"
          >
            Merge PDF
          </button>

        </div>

      </div>
    </main>
  );
}