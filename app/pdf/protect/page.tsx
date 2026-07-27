"use client";

import { useState } from "react";

export default function ProtectPDFPage() {
  const [file, setFile] = useState<File | null>(null);
  const [password, setPassword] = useState("");

  const handleProtect = async () => {
  if (!file) {
    alert("Please select a PDF file.");
    return;
  }

  if (!password.trim()) {
    alert("Please enter a password.");
    return;
  }

  try {
    const formData = new FormData();
    formData.append("file", file);
    formData.append("password", password);

    const response = await fetch("/api/protect-pdf", {
      method: "POST",
      body: formData,
    });

    const data = await response.json();

    alert(data.message);
  } catch (error) {
    console.error(error);
    alert("Something went wrong.");
  }
};

  return (
    <main className="min-h-screen bg-gray-950 px-6 py-20 text-white">
      <div className="mx-auto max-w-4xl">
        <h1 className="text-5xl font-bold">
          Protect <span className="text-cyan-400">PDF</span>
        </h1>

        <p className="mt-4 text-gray-400">
          Add password protection to your PDF.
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
            type="password"
            placeholder="Enter Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="w-full rounded-lg bg-slate-800 p-3"
          />

          <button
            onClick={handleProtect}
            className="mt-8 rounded-xl bg-cyan-500 px-8 py-3 font-bold hover:bg-cyan-600"
          >
            Protect PDF
          </button>
        </div>
      </div>
    </main>
  );
}