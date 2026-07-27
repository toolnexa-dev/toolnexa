"use client";

import { useState } from "react";

export default function JSONToolPage() {
  const [input, setInput] = useState("");
  const [output, setOutput] = useState("");

  const formatJSON = () => {
    try {
      const parsed = JSON.parse(input);
      setOutput(JSON.stringify(parsed, null, 2));
    } catch {
      alert("Invalid JSON");
    }
  };

  const minifyJSON = () => {
    try {
      const parsed = JSON.parse(input);
      setOutput(JSON.stringify(parsed));
    } catch {
      alert("Invalid JSON");
    }
  };

  const validateJSON = () => {
    try {
      JSON.parse(input);
      alert("✅ Valid JSON");
    } catch {
      alert("❌ Invalid JSON");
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

  const downloadJSON = () => {
    if (!output) {
      alert("Nothing to download.");
      return;
    }

    const blob = new Blob([output], {
      type: "application/json",
    });

    const url = URL.createObjectURL(blob);

    const a = document.createElement("a");
    a.href = url;
    a.download = "formatted.json";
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
          JSON <span className="text-cyan-400">Tool</span>
        </h1>

        <p className="mt-4 text-gray-400">
          Format, Validate and Minify JSON instantly.
        </p>

        <div className="mt-10 grid gap-8 md:grid-cols-2">

          <div>

            <h2 className="mb-3 text-xl font-bold">
              Input JSON
            </h2>

            <textarea
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder='{"name":"ToolNexa"}'
              className="h-96 w-full rounded-xl border border-cyan-500 bg-slate-900 p-4 outline-none"
            />

          </div>

          <div>

            <h2 className="mb-3 text-xl font-bold">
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
            onClick={formatJSON}
            className="rounded-xl bg-cyan-500 px-6 py-3 font-bold text-black hover:bg-cyan-600"
          >
            Format JSON
          </button>

          <button
            onClick={minifyJSON}
            className="rounded-xl bg-blue-500 px-6 py-3 font-bold hover:bg-blue-600"
          >
            Minify JSON
          </button>

          <button
            onClick={validateJSON}
            className="rounded-xl bg-yellow-500 px-6 py-3 font-bold text-black hover:bg-yellow-600"
          >
            Validate JSON
          </button>

          <button
            onClick={copyOutput}
            className="rounded-xl bg-green-500 px-6 py-3 font-bold hover:bg-green-600"
          >
            Copy Output
          </button>

          <button
            onClick={downloadJSON}
            className="rounded-xl bg-purple-500 px-6 py-3 font-bold hover:bg-purple-600"
          >
            Download JSON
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