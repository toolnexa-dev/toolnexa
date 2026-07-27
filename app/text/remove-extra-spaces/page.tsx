"use client";

import { useMemo, useState } from "react";

export default function RemoveExtraSpacesPage() {
  const [input, setInput] = useState("");
  const [output, setOutput] = useState("");

  const handleProcess = () => {
    const cleaned = input
      .split("\n")
      .map((line) => line.replace(/\s+/g, " ").trim())
      .filter((line) => line !== "")
      .join("\n");

    setOutput(cleaned);
  };

  const handleCopy = async () => {
    if (!output) {
      alert("Nothing to copy.");
      return;
    }

    await navigator.clipboard.writeText(output);
    alert("Copied Successfully.");
  };

  const handleClear = () => {
    setInput("");
    setOutput("");
  };

  const wordCount = useMemo(() => {
    return output.trim() === ""
      ? 0
      : output.trim().split(/\s+/).length;
  }, [output]);

  const charCount = output.length;

  const lineCount = useMemo(() => {
    return output === ""
      ? 0
      : output.split("\n").length;
  }, [output]);

  return (
    <main className="min-h-screen bg-gray-950 px-6 py-20 text-white">
      <div className="mx-auto max-w-6xl">

        <h1 className="text-5xl font-bold">
          Remove <span className="text-cyan-400">Extra Spaces</span>
        </h1>

        <p className="mt-4 text-gray-400">
          Remove multiple spaces, trim lines and delete empty lines instantly.
        </p>

        <div className="mt-10 grid gap-8 md:grid-cols-2">

          <div>
            <h2 className="mb-3 text-xl font-semibold">
              Input
            </h2>

            <textarea
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Paste your text here..."
              className="h-96 w-full rounded-xl border border-cyan-500 bg-slate-900 p-4 outline-none"
            />
          </div>

          <div>
            <h2 className="mb-3 text-xl font-semibold">
              Output
            </h2>

            <textarea
              value={output}
              readOnly
              className="h-96 w-full rounded-xl border border-cyan-500 bg-slate-900 p-4 outline-none"
            />
          </div>

        </div>

        <div className="mt-8 flex flex-wrap gap-4">

          <button
            onClick={handleProcess}
            className="rounded-xl bg-cyan-500 px-8 py-3 font-bold text-black hover:bg-cyan-600"
          >
            Remove Extra Spaces
          </button>

          <button
            onClick={handleCopy}
            className="rounded-xl bg-green-500 px-8 py-3 font-bold hover:bg-green-600"
          >
            Copy Output
          </button>

          <button
            onClick={handleClear}
            className="rounded-xl bg-red-500 px-8 py-3 font-bold hover:bg-red-600"
          >
            Clear
          </button>

        </div>

        <div className="mt-10 grid gap-4 md:grid-cols-3">

          <div className="rounded-xl bg-slate-900 p-6 text-center">
            <h3 className="font-bold">
              Words
            </h3>

            <p className="mt-3 text-3xl font-bold text-cyan-400">
              {wordCount}
            </p>
          </div>

          <div className="rounded-xl bg-slate-900 p-6 text-center">
            <h3 className="font-bold">
              Characters
            </h3>

            <p className="mt-3 text-3xl font-bold text-cyan-400">
              {charCount}
            </p>
          </div>

          <div className="rounded-xl bg-slate-900 p-6 text-center">
            <h3 className="font-bold">
              Lines
            </h3>

            <p className="mt-3 text-3xl font-bold text-cyan-400">
              {lineCount}
            </p>
          </div>

        </div>

      </div>
    </main>
  );
}