"use client";

import { useState } from "react";
import { PDFDocument } from "pdf-lib";

export default function PDFMetadataPage() {
  const [file, setFile] = useState<File | null>(null);

  const [title, setTitle] = useState("");
  const [author, setAuthor] = useState("");
  const [subject, setSubject] = useState("");
  const [keywords, setKeywords] = useState("");
  const [creator, setCreator] = useState("");

  const [loading, setLoading] = useState(false);

  async function handleSaveMetadata() {
    if (!file) {
      alert("Please select a PDF.");
      return;
    }

    try {
      setLoading(true);

      const bytes = await file.arrayBuffer();

      const pdfDoc = await PDFDocument.load(bytes);

      if (title) pdfDoc.setTitle(title);
      if (author) pdfDoc.setAuthor(author);
      if (subject) pdfDoc.setSubject(subject);

      if (keywords.trim()) {
        pdfDoc.setKeywords(
          keywords
            .split(",")
            .map((k) => k.trim())
            .filter(Boolean)
        );
      }

      if (creator) pdfDoc.setCreator(creator);

      pdfDoc.setProducer("ToolNexa");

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
      a.download = "metadata-updated.pdf";
      a.click();

      URL.revokeObjectURL(url);

      alert("Metadata updated successfully!");

    } catch (err) {
      console.error(err);
      alert("Failed to update metadata.");

    } finally {
      setLoading(false);
    }
  }

  return (
    <main className="min-h-screen bg-gray-950 px-6 py-20 text-white">

      <div className="mx-auto max-w-4xl">

        <h1 className="text-5xl font-bold">
          PDF{" "}
          <span className="text-cyan-400">
            Metadata
          </span>
        </h1>

        <p className="mt-4 text-gray-400">
          Edit your PDF title, author, subject and metadata.
        </p>


        <div className="mt-10 rounded-2xl border-2 border-dashed border-cyan-500 p-10">

          <input
            type="file"
            accept=".pdf"
            className="mb-6 block"
            onChange={(e) => {
              if (e.target.files) {
                setFile(e.target.files[0]);
              }
            }}
          />


          <input
            type="text"
            placeholder="Title"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            className="mb-4 w-full rounded-lg bg-slate-800 p-3"
          />


          <input
            type="text"
            placeholder="Author"
            value={author}
            onChange={(e) => setAuthor(e.target.value)}
            className="mb-4 w-full rounded-lg bg-slate-800 p-3"
          />


          <input
            type="text"
            placeholder="Subject"
            value={subject}
            onChange={(e) => setSubject(e.target.value)}
            className="mb-4 w-full rounded-lg bg-slate-800 p-3"
          />


          <input
            type="text"
            placeholder="Keywords (comma separated)"
            value={keywords}
            onChange={(e) => setKeywords(e.target.value)}
            className="mb-4 w-full rounded-lg bg-slate-800 p-3"
          />


          <input
            type="text"
            placeholder="Creator"
            value={creator}
            onChange={(e) => setCreator(e.target.value)}
            className="mb-6 w-full rounded-lg bg-slate-800 p-3"
          />


          <button
            onClick={handleSaveMetadata}
            disabled={loading}
            className="rounded-xl bg-cyan-500 px-8 py-3 font-bold text-black hover:bg-cyan-600 disabled:opacity-50"
          >
            {loading
              ? "Saving..."
              : "Save Metadata"}
          </button>

        </div>

      </div>

    </main>
  );
}