"use client";

import { useState } from "react";

export default function CSSToolPage() {
  const [input, setInput] = useState("");
  const [output, setOutput] = useState("");

  const formatCSS = () => {
    if (!input.trim()) {
      alert("Please enter CSS.");
      return;
    }

    try {
      let css = input
        .replace(/\{/g, " {\n")
        .replace(/\}/g, "\n}\n")
        .replace(/;/g, ";\n")
        .replace(/\n\s*\n/g, "\n");

      setOutput(css.trim());
    } catch {
      alert("Unable to format CSS.");
    }
  };

  const minifyCSS = () => {
    if (!input.trim()) {
      alert("Please enter CSS.");
      return;
    }

    const css = input
      .replace(/\/\*[\s\S]*?\*\//g, "")
      .replace(/\s+/g, " ")
      .replace(/\s*{\s*/g, "{")
      .replace(/\s*}\s*/g, "}")
      .replace(/\s*;\s*/g, ";")
      .replace(/\s*:\s*/g, ":")
      .replace(/\s*,\s*/g, ",")
      .trim();

    setOutput(css);
  };

  const copyOutput = async () => {
    if (!output) {
      alert("Nothing to copy.");
      return;
    }

    await navigator.clipboard.writeText(output);
    alert("Copied Successfully.");
  };

  const downloadCSS = () => {
    if (!output) {
      alert("Nothing to download.");
      return;
    }

    const blob = new Blob([output], {
      type: "text/css",
    });

    const url = URL.createObjectURL(blob);

    const a = document.createElement("a");
    a.href = url;
    a.download = "style.css";
    a.click();

    URL.revokeObjectURL(url);
  };

  const clearAll = () => {
    setInput("");
    setOutput("");
  };

  return (
    <main className="min-h-screen bg-gray-950 px-6 py-20 text-white">
      <div className="mx-auto max-w-6xl">

        <h1 className="text-5xl font-bold">
          CSS <span className="text-cyan-400">Tool</span>
        </h1>

        <p className="mt-4 text-gray-400">
          Format and Minify CSS instantly.
        </p>

        <div className="mt-10 grid gap-8 md:grid-cols-2">

          <div>
            <h2 className="mb-3 text-xl font-bold">
              CSS Input
            </h2>

            <textarea
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="body{background:black;color:white;}"
              className="h-96 w-full rounded-xl border border-cyan-500 bg-slate-900 p-4 font-mono outline-none"
            />
          </div>

          <div>
            <h2 className="mb-3 text-xl font-bold">
              Output
            </h2>

            <textarea
              value={output}
              readOnly
              className="h-96 w-full rounded-xl border border-cyan-500 bg-slate-900 p-4 font-mono outline-none"
            />
          </div>

        </div>

        <div className="mt-8 flex flex-wrap gap-4">

          <button
            onClick={formatCSS}
            className="rounded-xl bg-cyan-500 px-6 py-3 font-bold text-black hover:bg-cyan-600"
          >
            Format CSS
          </button>

          <button
            onClick={minifyCSS}
            className="rounded-xl bg-blue-500 px-6 py-3 font-bold hover:bg-blue-600"
          >
            Minify CSS
          </button>

          <button
            onClick={copyOutput}
            className="rounded-xl bg-green-500 px-6 py-3 font-bold hover:bg-green-600"
          >
            Copy
          </button>

          <button
            onClick={downloadCSS}
            className="rounded-xl bg-purple-500 px-6 py-3 font-bold hover:bg-purple-600"
          >
            Download
          </button>

          <button
            onClick={clearAll}
            className="rounded-xl bg-red-500 px-6 py-3 font-bold hover:bg-red-600"
          >
            Clear
          </button>

        </div>

      </div>
    </main>
  );
}