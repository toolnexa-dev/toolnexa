"use client";

import { useState } from "react";

export default function XMLToolPage() {
  const [input, setInput] = useState("");
  const [output, setOutput] = useState("");

  const formatXML = () => {
    if (!input.trim()) {
      alert("Please enter XML.");
      return;
    }

    try {
      const xml = input.replace(/>\s*</g, "><");
      let formatted = "";
      let indent = 0;

      xml.split(/(?=<)|(?<=>)/g).forEach((node) => {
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
          !node.startsWith("<?") &&
          !node.startsWith("<!")
        ) {
          indent++;
        }
      });

      setOutput(formatted);
    } catch {
      alert("Invalid XML.");
    }
  };

  const minifyXML = () => {
    if (!input.trim()) {
      alert("Please enter XML.");
      return;
    }

    const xml = input
      .replace(/\n/g, "")
      .replace(/\t/g, "")
      .replace(/>\s+</g, "><")
      .replace(/\s{2,}/g, " ")
      .trim();

    setOutput(xml);
  };

  const copyOutput = async () => {
    if (!output) {
      alert("Nothing to copy.");
      return;
    }

    await navigator.clipboard.writeText(output);
    alert("Copied Successfully.");
  };

  const downloadXML = () => {
    if (!output) {
      alert("Nothing to download.");
      return;
    }

    const blob = new Blob([output], {
      type: "application/xml",
    });

    const url = URL.createObjectURL(blob);

    const a = document.createElement("a");
    a.href = url;
    a.download = "output.xml";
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
          XML <span className="text-cyan-400">Tool</span>
        </h1>

        <p className="mt-4 text-gray-400">
          Format and Minify XML instantly.
        </p>

        <div className="mt-10 grid gap-8 md:grid-cols-2">

          <div>
            <h2 className="mb-3 text-xl font-bold">
              XML Input
            </h2>

            <textarea
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="<root><name>ToolNexa</name></root>"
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
            onClick={formatXML}
            className="rounded-xl bg-cyan-500 px-6 py-3 font-bold text-black hover:bg-cyan-600"
          >
            Format XML
          </button>

          <button
            onClick={minifyXML}
            className="rounded-xl bg-blue-500 px-6 py-3 font-bold hover:bg-blue-600"
          >
            Minify XML
          </button>

          <button
            onClick={copyOutput}
            className="rounded-xl bg-green-500 px-6 py-3 font-bold hover:bg-green-600"
          >
            Copy
          </button>

          <button
            onClick={downloadXML}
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