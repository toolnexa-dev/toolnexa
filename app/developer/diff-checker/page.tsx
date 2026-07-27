"use client";

import { useState } from "react";

export default function DiffCheckerPage() {
  const [left, setLeft] = useState("");
  const [right, setRight] = useState("");
  const [result, setResult] = useState("");

  const compareText = () => {
    const leftLines = left.split("\n");
    const rightLines = right.split("\n");

    let output = "";

    const max = Math.max(leftLines.length, rightLines.length);

    for (let i = 0; i < max; i++) {
      const l = leftLines[i] ?? "";
      const r = rightLines[i] ?? "";

      if (l === r) {
        output += `✅ Line ${i + 1}: ${l}\n`;
      } else {
        output += `❌ Line ${i + 1}\n`;
        output += `Left : ${l}\n`;
        output += `Right: ${r}\n\n`;
      }
    }

    setResult(output);
  };

  const copyResult = async () => {
    if (!result) {
      alert("Nothing to copy.");
      return;
    }

    await navigator.clipboard.writeText(result);

    alert("Copied Successfully.");
  };

  const downloadReport = () => {
    if (!result) {
      alert("Nothing to download.");
      return;
    }

    const blob = new Blob([result], {
      type: "text/plain",
    });

    const url = URL.createObjectURL(blob);

    const a = document.createElement("a");

    a.href = url;
    a.download = "diff-report.txt";
    a.click();

    URL.revokeObjectURL(url);
  };

  const clearAll = () => {
    setLeft("");
    setRight("");
    setResult("");
  };

  return (
    <main className="min-h-screen bg-gray-950 px-6 py-20 text-white">
      <div className="mx-auto max-w-7xl">

        <h1 className="text-5xl font-bold">
          Diff <span className="text-cyan-400">Checker</span>
        </h1>

        <p className="mt-4 text-gray-400">
          Compare two text blocks line by line.
        </p>

        <div className="mt-10 grid gap-8 md:grid-cols-2">

          <div>

            <h2 className="mb-3 text-xl font-bold">
              Text A
            </h2>

            <textarea
              value={left}
              onChange={(e) => setLeft(e.target.value)}
              placeholder="Enter first text..."
              className="h-96 w-full rounded-xl border border-cyan-500 bg-slate-900 p-4 font-mono outline-none"
            />

          </div>

          <div>

            <h2 className="mb-3 text-xl font-bold">
              Text B
            </h2>

            <textarea
              value={right}
              onChange={(e) => setRight(e.target.value)}
              placeholder="Enter second text..."
              className="h-96 w-full rounded-xl border border-cyan-500 bg-slate-900 p-4 font-mono outline-none"
            />

          </div>

        </div>

        <div className="mt-8 flex flex-wrap gap-4">

          <button
            onClick={compareText}
            className="rounded-xl bg-cyan-500 px-6 py-3 font-bold text-black hover:bg-cyan-600"
          >
            Compare
          </button>

          <button
            onClick={copyResult}
            className="rounded-xl bg-green-500 px-6 py-3 font-bold hover:bg-green-600"
          >
            Copy Result
          </button>

          <button
            onClick={downloadReport}
            className="rounded-xl bg-blue-500 px-6 py-3 font-bold hover:bg-blue-600"
          >
            Download Report
          </button>

          <button
            onClick={clearAll}
            className="rounded-xl bg-red-500 px-6 py-3 font-bold hover:bg-red-600"
          >
            Clear
          </button>

        </div>

        <div className="mt-10">

          <h2 className="mb-3 text-xl font-bold">
            Result
          </h2>

          <textarea
            value={result}
            readOnly
            className="h-96 w-full rounded-xl border border-cyan-500 bg-slate-900 p-4 font-mono outline-none"
          />

        </div>

      </div>
    </main>
  );
}