"use client";

import { useMemo, useState } from "react";

export default function SortLinesPage() {
  const [input, setInput] = useState("");
  const [output, setOutput] = useState("");

  const getLines = () =>
    input
      .split("\n")
      .map((line) => line.trim())
      .filter((line) => line !== "");

  const sortAZ = () => {
    const lines = getLines().sort((a, b) => a.localeCompare(b));
    setOutput(lines.join("\n"));
  };

  const sortZA = () => {
    const lines = getLines().sort((a, b) => b.localeCompare(a));
    setOutput(lines.join("\n"));
  };

  const removeDuplicates = () => {
    const unique = [...new Set(getLines())];
    setOutput(unique.join("\n"));
  };

  const removeEmpty = () => {
    setOutput(getLines().join("\n"));
  };

  const copyOutput = async () => {
    if (!output) {
      alert("Nothing to copy.");
      return;
    }

    await navigator.clipboard.writeText(output);
    alert("Copied Successfully.");
  };

  const clearAll = () => {
    setInput("");
    setOutput("");
  };

  const lineCount = useMemo(() => {
    return output
      .split("\n")
      .filter((line) => line.trim() !== "").length;
  }, [output]);

  return (
    <main className="min-h-screen bg-gray-950 px-6 py-20 text-white">
      <div className="mx-auto max-w-6xl">

        <h1 className="text-5xl font-bold">
          Sort <span className="text-cyan-400">Lines</span>
        </h1>

        <p className="mt-4 text-gray-400">
          Sort text lines alphabetically and clean your text.
        </p>

        <div className="mt-10 grid gap-8 md:grid-cols-2">

          <div>
            <h2 className="mb-3 text-xl font-semibold">
              Input
            </h2>

            <textarea
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Paste text here..."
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
            onClick={sortAZ}
            className="rounded-xl bg-cyan-500 px-6 py-3 font-bold text-black"
          >
            Sort A → Z
          </button>

          <button
            onClick={sortZA}
            className="rounded-xl bg-cyan-500 px-6 py-3 font-bold text-black"
          >
            Sort Z → A
          </button>

          <button
            onClick={removeDuplicates}
            className="rounded-xl bg-yellow-500 px-6 py-3 font-bold text-black"
          >
            Remove Duplicates
          </button>

          <button
            onClick={removeEmpty}
            className="rounded-xl bg-purple-500 px-6 py-3 font-bold"
          >
            Remove Empty Lines
          </button>

        </div>

        <div className="mt-4 flex flex-wrap gap-4">

          <button
            onClick={copyOutput}
            className="rounded-xl bg-green-500 px-6 py-3 font-bold"
          >
            Copy Output
          </button>

          <button
            onClick={clearAll}
            className="rounded-xl bg-red-500 px-6 py-3 font-bold"
          >
            Clear
          </button>

        </div>

        <div className="mt-10 rounded-xl bg-slate-900 p-6 text-center">

          <h3 className="text-xl font-bold">
            Output Lines
          </h3>

          <p className="mt-3 text-4xl font-bold text-cyan-400">
            {lineCount}
          </p>

        </div>

      </div>
    </main>
  );
}