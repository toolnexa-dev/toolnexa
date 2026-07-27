"use client";

import { useState } from "react";
import ReactMarkdown from "react-markdown";

export default function MarkdownPreviewPage() {
  const [markdown, setMarkdown] = useState(`# ToolNexa

## Markdown Preview

**Bold Text**

*Italic Text*

- Item 1
- Item 2
- Item 3

[Visit ToolNexa](https://example.com)

\`\`\`js
console.log("Hello ToolNexa");
\`\`\`
`);

  const copyMarkdown = async () => {
    await navigator.clipboard.writeText(markdown);
    alert("Markdown Copied");
  };

  const downloadMarkdown = () => {
    const blob = new Blob([markdown], {
      type: "text/markdown",
    });

    const url = URL.createObjectURL(blob);

    const a = document.createElement("a");
    a.href = url;
    a.download = "markdown.md";
    a.click();

    URL.revokeObjectURL(url);
  };

  const clearAll = () => {
    setMarkdown("");
  };

  return (
    <main className="min-h-screen bg-gray-950 px-6 py-20 text-white">
      <div className="mx-auto max-w-7xl">

        <h1 className="text-5xl font-bold">
          Markdown <span className="text-cyan-400">Preview</span>
        </h1>

        <p className="mt-4 text-gray-400">
          Write Markdown and preview it live.
        </p>

        <div className="mt-10 grid gap-8 md:grid-cols-2">

          <div>

            <h2 className="mb-3 text-xl font-bold">
              Markdown Editor
            </h2>

            <textarea
              value={markdown}
              onChange={(e) => setMarkdown(e.target.value)}
              className="h-[600px] w-full rounded-xl border border-cyan-500 bg-slate-900 p-4 font-mono outline-none"
            />

          </div>

          <div>

            <div className="mb-3 flex items-center justify-between">

              <h2 className="text-xl font-bold">
                Live Preview
              </h2>

              <div className="flex gap-2">

                <button
                  onClick={copyMarkdown}
                  className="rounded-lg bg-green-500 px-4 py-2 font-bold"
                >
                  Copy
                </button>

                <button
                  onClick={downloadMarkdown}
                  className="rounded-lg bg-blue-500 px-4 py-2 font-bold"
                >
                  Download
                </button>

                <button
                  onClick={clearAll}
                  className="rounded-lg bg-red-500 px-4 py-2 font-bold"
                >
                  Clear
                </button>

              </div>

            </div>

            <div className="prose prose-invert max-w-none rounded-xl border border-cyan-500 bg-slate-900 p-6 overflow-auto min-h-[600px]">
              <ReactMarkdown>
                {markdown}
              </ReactMarkdown>
            </div>

          </div>

        </div>

      </div>
    </main>
  );
}