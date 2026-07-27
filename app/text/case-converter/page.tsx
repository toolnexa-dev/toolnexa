"use client";

import { useMemo, useState } from "react";

export default function CaseConverterPage() {
  const [text, setText] = useState("");

  const wordCount = useMemo(() => {
    return text.trim() === ""
      ? 0
      : text.trim().split(/\s+/).length;
  }, [text]);

  const charCount = text.length;

  const sentenceCount = useMemo(() => {
    return text
      .split(/[.!?]+/)
      .filter((s) => s.trim() !== "").length;
  }, [text]);

  const toUpper = () => {
    setText(text.toUpperCase());
  };

  const toLower = () => {
    setText(text.toLowerCase());
  };

  const toTitle = () => {
    const title = text.replace(/\w\S*/g, (word) => {
      return (
        word.charAt(0).toUpperCase() +
        word.slice(1).toLowerCase()
      );
    });

    setText(title);
  };

  const clearText = () => {
    setText("");
  };

  const copyText = async () => {
    if (!text) {
      alert("Nothing to copy.");
      return;
    }

    await navigator.clipboard.writeText(text);

    alert("Copied Successfully.");
  };

  return (
    <main className="min-h-screen bg-gray-950 px-6 py-20 text-white">
      <div className="mx-auto max-w-5xl">

        <h1 className="text-5xl font-bold">
          Text <span className="text-cyan-400">Case Converter</span>
        </h1>

        <p className="mt-4 text-gray-400">
          Convert text into Uppercase, Lowercase or Title Case instantly.
        </p>

        <textarea
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder="Type or Paste your text here..."
          className="mt-10 h-72 w-full rounded-2xl border border-cyan-500 bg-slate-900 p-5 text-lg outline-none"
        />

        <div className="mt-8 grid gap-4 md:grid-cols-3">

          <button
            onClick={toUpper}
            className="rounded-xl bg-cyan-500 py-3 font-bold text-black hover:bg-cyan-600"
          >
            UPPERCASE
          </button>

          <button
            onClick={toLower}
            className="rounded-xl bg-cyan-500 py-3 font-bold text-black hover:bg-cyan-600"
          >
            lowercase
          </button>

          <button
            onClick={toTitle}
            className="rounded-xl bg-cyan-500 py-3 font-bold text-black hover:bg-cyan-600"
          >
            Title Case
          </button>

        </div>

        <div className="mt-4 grid gap-4 md:grid-cols-2">

          <button
            onClick={copyText}
            className="rounded-xl bg-green-500 py-3 font-bold hover:bg-green-600"
          >
            Copy Text
          </button>

          <button
            onClick={clearText}
            className="rounded-xl bg-red-500 py-3 font-bold hover:bg-red-600"
          >
            Clear
          </button>

        </div>

        <div className="mt-10 grid gap-4 md:grid-cols-3">

          <div className="rounded-xl bg-slate-900 p-6 text-center">
            <h3 className="text-lg font-bold">
              Characters
            </h3>

            <p className="mt-3 text-3xl font-bold text-cyan-400">
              {charCount}
            </p>
          </div>

          <div className="rounded-xl bg-slate-900 p-6 text-center">
            <h3 className="text-lg font-bold">
              Words
            </h3>

            <p className="mt-3 text-3xl font-bold text-cyan-400">
              {wordCount}
            </p>
          </div>

          <div className="rounded-xl bg-slate-900 p-6 text-center">
            <h3 className="text-lg font-bold">
              Sentences
            </h3>

            <p className="mt-3 text-3xl font-bold text-cyan-400">
              {sentenceCount}
            </p>
          </div>

        </div>

      </div>
    </main>
  );
}