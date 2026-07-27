"use client";

import { useMemo, useState } from "react";

export default function ReverseTextPage() {
  const [input, setInput] = useState("");
  const [output, setOutput] = useState("");

  const reverseText = () => {
    setOutput(input.split("").reverse().join(""));
  };

  const reverseLines = () => {
    setOutput(input.split("\n").reverse().join("\n"));
  };

  const reverseWords = () => {
    const result = input
      .split("\n")
      .map((line) => line.split(/\s+/).reverse().join(" "))
      .join("\n");

    setOutput(result);
  };

  const reverseCharactersEachLine = () => {
    const result = input
      .split("\n")
      .map((line) => line.split("").reverse().join(""))
      .join("\n");

    setOutput(result);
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

  const wordCount = useMemo(() => {
    return output.trim() === ""
      ? 0
      : output.trim().split(/\s+/).length;
  }, [output]);

  const charCount = output.length;

  return (
    <main className="min-h-screen bg-gray-950 px-6 py-20 text-white">
      <div className="mx-auto max-w-6xl">

        <h1 className="text-5xl font-bold">
          Reverse <span className="text-cyan-400">Text</span>
        </h1>

        <p className="mt-4 text-gray-400">
          Reverse text, words or lines instantly.
        </p>

        <div className="mt-10 grid gap-8 md:grid-cols-2">

          <div>
            <h2 className="mb-3 text-xl font-bold">
              Input
            </h2>

            <textarea
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Type or Paste text..."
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
            onClick={reverseText}
            className="rounded-xl bg-cyan-500 px-6 py-3 font-bold text-black"
          >
            Reverse Text
          </button>

          <button
            onClick={reverseLines}
            className="rounded-xl bg-blue-500 px-6 py-3 font-bold"
          >
            Reverse Lines
          </button>

          <button
            onClick={reverseWords}
            className="rounded-xl bg-purple-500 px-6 py-3 font-bold"
          >
            Reverse Words
          </button>

          <button
            onClick={reverseCharactersEachLine}
            className="rounded-xl bg-yellow-500 px-6 py-3 font-bold text-black"
          >
            Reverse Characters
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

        <div className="mt-10 grid gap-4 md:grid-cols-2">

          <div className="rounded-xl bg-slate-900 p-6 text-center">
            <h3 className="font-bold">Characters</h3>
            <p className="mt-3 text-4xl font-bold text-cyan-400">
              {charCount}
            </p>
          </div>

          <div className="rounded-xl bg-slate-900 p-6 text-center">
            <h3 className="font-bold">Words</h3>
            <p className="mt-3 text-4xl font-bold text-cyan-400">
              {wordCount}
            </p>
          </div>

        </div>

      </div>
    </main>
  );
}