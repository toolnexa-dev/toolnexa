"use client";

import { useState } from "react";

export default function YAMLToolPage() {
  const [input, setInput] = useState("");
  const [output, setOutput] = useState("");

  const formatYAML = () => {
    if (!input.trim()) {
      alert("Please enter YAML.");
      return;
    }

    const lines = input
      .split("\n")
      .map((line) => line.trimEnd())
      .filter((line) => line !== "");

    setOutput(lines.join("\n"));
  };

  const copyOutput = async () => {
    if (!output) {
      alert("Nothing to copy.");
      return;
    }

    await navigator.clipboard.writeText(output);
    alert("Copied Successfully.");
  };

  const downloadYAML = () => {
    if (!output) {
      alert("Nothing to download.");
      return;
    }

    const blob = new Blob([output], {
      type: "text/yaml",
    });

    const url = URL.createObjectURL(blob);

    const a = document.createElement("a");

    a.href = url;
    a.download = "output.yaml";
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
          YAML <span className="text-cyan-400">Tool</span>
        </h1>

        <p className="mt-4 text-gray-400">
          Format and manage YAML files easily.
        </p>

        <div className="mt-10 grid gap-8 md:grid-cols-2">

          <div>

            <h2 className="mb-3 text-xl font-bold">
              YAML Input
            </h2>

            <textarea
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder={`name: ToolNexa
version: 1.0
author: OpenAI`}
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
            onClick={formatYAML}
            className="rounded-xl bg-cyan-500 px-6 py-3 font-bold text-black hover:bg-cyan-600"
          >
            Format YAML
          </button>

          <button
            onClick={copyOutput}
            className="rounded-xl bg-green-500 px-6 py-3 font-bold hover:bg-green-600"
          >
            Copy
          </button>

          <button
            onClick={downloadYAML}
            className="rounded-xl bg-blue-500 px-6 py-3 font-bold hover:bg-blue-600"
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