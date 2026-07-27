"use client";

import { useState } from "react";

export default function HTMLToolPage() {
  const [input, setInput] = useState("");
  const [output, setOutput] = useState("");

  const formatHTML = () => {
    if (!input.trim()) {
      alert("Please enter HTML code.");
      return;
    }

    try {
      const html = input.replace(/>\s+</g, "><");

      let formatted = "";
      let indent = 0;

      html.split(/(?=<)|(?<=>)/g).forEach((node) => {
        if (!node.trim()) return;

        if (node.startsWith("</")) {
          indent--;
        }

        formatted +=
          "  ".repeat(Math.max(indent, 0)) +
          node.trim() +
          "\n";

        if (
          node.startsWith("<") &&
          !node.startsWith("</") &&
          !node.endsWith("/>") &&
          !node.startsWith("<!")
        ) {
          indent++;
        }
      });

      setOutput(formatted);
    } catch {
      alert("Invalid HTML.");
    }
  };

  const minifyHTML = () => {
    if (!input.trim()) {
      alert("Please enter HTML code.");
      return;
    }

    const minified = input
      .replace(/\n/g, "")
      .replace(/\t/g, "")
      .replace(/\s{2,}/g, " ")
      .replace(/>\s+</g, "><")
      .trim();

    setOutput(minified);
  };

  const escapeHTML = () => {
    const escaped = input
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");

    setOutput(escaped);
  };

  const unescapeHTML = () => {
    const unescaped = input
      .replace(/&lt;/g, "<")
      .replace(/&gt;/g, ">")
      .replace(/&quot;/g, '"')
      .replace(/&#39;/g, "'")
      .replace(/&amp;/g, "&");

    setOutput(unescaped);
  };

  const copyOutput = async () => {
    if (!output) {
      alert("Nothing to copy.");
      return;
    }

    await navigator.clipboard.writeText(output);
    alert("Copied Successfully.");
  };

  const downloadHTML = () => {
    if (!output) {
      alert("Nothing to download.");
      return;
    }

    const blob = new Blob([output], {
      type: "text/html",
    });

    const url = URL.createObjectURL(blob);

    const a = document.createElement("a");

    a.href = url;
    a.download = "output.html";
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
          HTML <span className="text-cyan-400">Tool</span>
        </h1>

        <p className="mt-4 text-gray-400">
          Format, Minify, Escape and Unescape HTML instantly.
        </p>

        <div className="mt-10 grid gap-8 md:grid-cols-2">

          <div>

            <h2 className="mb-3 text-xl font-bold">
              HTML Input
            </h2>

            <textarea
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="<h1>Hello ToolNexa</h1>"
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
            onClick={formatHTML}
            className="rounded-xl bg-cyan-500 px-6 py-3 font-bold text-black hover:bg-cyan-600"
          >
            Format
          </button>

          <button
            onClick={minifyHTML}
            className="rounded-xl bg-blue-500 px-6 py-3 font-bold hover:bg-blue-600"
          >
            Minify
          </button>

          <button
            onClick={escapeHTML}
            className="rounded-xl bg-yellow-500 px-6 py-3 font-bold text-black hover:bg-yellow-600"
          >
            Escape
          </button>

          <button
            onClick={unescapeHTML}
            className="rounded-xl bg-purple-500 px-6 py-3 font-bold hover:bg-purple-600"
          >
            Unescape
          </button>

          <button
            onClick={copyOutput}
            className="rounded-xl bg-green-500 px-6 py-3 font-bold hover:bg-green-600"
          >
            Copy
          </button>

          <button
            onClick={downloadHTML}
            className="rounded-xl bg-indigo-500 px-6 py-3 font-bold hover:bg-indigo-600"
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