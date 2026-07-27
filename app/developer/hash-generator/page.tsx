"use client";

import { useState } from "react";

export default function HashGeneratorPage() {
  const [input, setInput] = useState("");
  const [output, setOutput] = useState("");

  const generateSHA256 = async () => {
    if (!input) {
      alert("Enter text first.");
      return;
    }

    const encoder = new TextEncoder();
    const data = encoder.encode(input);

    const hashBuffer = await crypto.subtle.digest("SHA-256", data);

    const hashArray = Array.from(new Uint8Array(hashBuffer));

    const hashHex = hashArray
      .map((b) => b.toString(16).padStart(2, "0"))
      .join("");

    setOutput(hashHex);
  };

  const generateSHA1 = async () => {
    if (!input) {
      alert("Enter text first.");
      return;
    }

    const encoder = new TextEncoder();
    const data = encoder.encode(input);

    const hashBuffer = await crypto.subtle.digest("SHA-1", data);

    const hashArray = Array.from(new Uint8Array(hashBuffer));

    const hashHex = hashArray
      .map((b) => b.toString(16).padStart(2, "0"))
      .join("");

    setOutput(hashHex);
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

  return (
    <main className="min-h-screen bg-gray-950 px-6 py-20 text-white">
      <div className="mx-auto max-w-5xl">

        <h1 className="text-5xl font-bold">
          Hash <span className="text-cyan-400">Generator</span>
        </h1>

        <p className="mt-4 text-gray-400">
          Generate SHA-256 and SHA-1 hashes instantly.
        </p>

        <div className="mt-10">

          <textarea
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Enter text..."
            className="h-52 w-full rounded-xl border border-cyan-500 bg-slate-900 p-4 outline-none"
          />

          <div className="mt-6 flex flex-wrap gap-4">

            <button
              onClick={generateSHA256}
              className="rounded-xl bg-cyan-500 px-6 py-3 font-bold text-black hover:bg-cyan-600"
            >
              SHA-256
            </button>

            <button
              onClick={generateSHA1}
              className="rounded-xl bg-blue-500 px-6 py-3 font-bold hover:bg-blue-600"
            >
              SHA-1
            </button>

            <button
              onClick={copyOutput}
              className="rounded-xl bg-green-500 px-6 py-3 font-bold hover:bg-green-600"
            >
              Copy
            </button>

            <button
              onClick={clearAll}
              className="rounded-xl bg-red-500 px-6 py-3 font-bold hover:bg-red-600"
            >
              Clear
            </button>

          </div>

          <textarea
            value={output}
            readOnly
            className="mt-8 h-64 w-full rounded-xl border border-cyan-500 bg-slate-900 p-4 font-mono outline-none"
          />

        </div>

      </div>
    </main>
  );
}