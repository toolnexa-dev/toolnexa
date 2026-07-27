"use client";

import { useState } from "react";

export default function JavaScriptToolPage() {
  const [input, setInput] = useState("");
  const [output, setOutput] = useState("");

  const formatJS = () => {
    if (!input.trim()) {
      alert("Please enter JavaScript.");
      return;
    }

    try {
      let js = input
        .replace(/\{/g, " {\n")
        .replace(/\}/g, "\n}\n")
        .replace(/;/g, ";\n")
        .replace(/\n\s*\n/g, "\n");

      setOutput(js.trim());
    } catch {
      alert("Unable to format JavaScript.");
    }
  };

  const minifyJS = () => {
    if (!input.trim()) {
      alert("Please enter JavaScript.");
      return;
    }

    try {
      const js = input
        .replace(/\/\/.*$/gm, "")
        .replace(/\/\*[\s\S]*?\*\//g, "")
        .replace(/\n/g, "")
        .replace(/\t/g, "")
        .replace(/\s{2,}/g, " ")
        .replace(/\s*{\s*/g, "{")
        .replace(/\s*}\s*/g, "}")
        .replace(/\s*;\s*/g, ";")
        .replace(/\s*=\s*/g, "=")
        .replace(/\s*,\s*/g, ",")
        .trim();

      setOutput(js);
    } catch {
      alert("Unable to minify JavaScript.");
    }
  };

  const copyOutput = async () => {
    if (!output) {
      alert("Nothing to copy.");
      return;
    }

    await navigator.clipboard.writeText(output);
    alert("Copied Successfully.");
  };

  const downloadJS = () => {
    if (!output) {
      alert("Nothing to download.");
      return;
    }

    const blob = new Blob([output], {
      type: "application/javascript",
    });

    const url = URL.createObjectURL(blob);

    const a = document.createElement("a");
    a.href = url;
    a.download = "script.js";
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
          JavaScript <span className="text-cyan-400">Tool</span>
        </h1>

        <p className="mt-4 text-gray-400">
          Format and Minify JavaScript instantly.
        </p>

        <div className="mt-10 grid gap-8 md:grid-cols-2">

          <div>

            <h2 className="mb-3 text-xl font-bold">
              JavaScript Input
            </h2>

            <textarea
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="function hello(){console.log('Hello ToolNexa');}"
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
            onClick={formatJS}
            className="rounded-xl bg-cyan-500 px-6 py-3 font-bold text-black hover:bg-cyan-600"
          >
            Format JS
          </button>

          <button
            onClick={minifyJS}
            className="rounded-xl bg-blue-500 px-6 py-3 font-bold hover:bg-blue-600"
          >
            Minify JS
          </button>

          <button
            onClick={copyOutput}
            className="rounded-xl bg-green-500 px-6 py-3 font-bold hover:bg-green-600"
          >
            Copy
          </button>

          <button
            onClick={downloadJS}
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