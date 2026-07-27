"use client";

import { useState } from "react";

export default function RegexTesterPage() {
  const [pattern, setPattern] = useState("");
  const [flags, setFlags] = useState("g");
  const [text, setText] = useState("");
  const [matches, setMatches] = useState<string[]>([]);

  const testRegex = () => {
    if (!pattern) {
      alert("Enter a Regex Pattern.");
      return;
    }

    try {
      const regex = new RegExp(pattern, flags);

      const result = text.match(regex);

      if (result) {
        setMatches(result);
      } else {
        setMatches([]);
      }
    } catch {
      alert("Invalid Regular Expression.");
    }
  };

  const copyMatches = async () => {
    if (matches.length === 0) {
      alert("Nothing to copy.");
      return;
    }

    await navigator.clipboard.writeText(matches.join("\n"));

    alert("Copied Successfully.");
  };

  const clearAll = () => {
    setPattern("");
    setFlags("g");
    setText("");
    setMatches([]);
  };

  return (
    <main className="min-h-screen bg-gray-950 px-6 py-20 text-white">
      <div className="mx-auto max-w-6xl">

        <h1 className="text-5xl font-bold">
          Regex <span className="text-cyan-400">Tester</span>
        </h1>

        <p className="mt-4 text-gray-400">
          Test Regular Expressions instantly.
        </p>

        <div className="mt-10 space-y-6">

          <div>
            <label className="mb-2 block font-semibold">
              Regex Pattern
            </label>

            <input
              type="text"
              value={pattern}
              onChange={(e) => setPattern(e.target.value)}
              placeholder="\d+"
              className="w-full rounded-xl border border-cyan-500 bg-slate-900 p-4 outline-none"
            />
          </div>

          <div>
            <label className="mb-2 block font-semibold">
              Flags
            </label>

            <input
              type="text"
              value={flags}
              onChange={(e) => setFlags(e.target.value)}
              placeholder="gim"
              className="w-full rounded-xl border border-cyan-500 bg-slate-900 p-4 outline-none"
            />
          </div>

          <div>
            <label className="mb-2 block font-semibold">
              Test Text
            </label>

            <textarea
              value={text}
              onChange={(e) => setText(e.target.value)}
              placeholder="Enter text here..."
              className="h-64 w-full rounded-xl border border-cyan-500 bg-slate-900 p-4 outline-none"
            />
          </div>

          <div className="flex flex-wrap gap-4">

            <button
              onClick={testRegex}
              className="rounded-xl bg-cyan-500 px-6 py-3 font-bold text-black hover:bg-cyan-600"
            >
              Test Regex
            </button>

            <button
              onClick={copyMatches}
              className="rounded-xl bg-green-500 px-6 py-3 font-bold hover:bg-green-600"
            >
              Copy Matches
            </button>

            <button
              onClick={clearAll}
              className="rounded-xl bg-red-500 px-6 py-3 font-bold hover:bg-red-600"
            >
              Clear
            </button>

          </div>

          <div className="rounded-xl border border-cyan-500 bg-slate-900 p-6">

            <h2 className="mb-4 text-2xl font-bold">
              Matches ({matches.length})
            </h2>

            {matches.length === 0 ? (
              <p className="text-gray-400">
                No matches found.
              </p>
            ) : (
              <ul className="space-y-2">
                {matches.map((match, index) => (
                  <li
                    key={index}
                    className="rounded-lg bg-slate-800 p-3 font-mono"
                  >
                    {match}
                  </li>
                ))}
              </ul>
            )}

          </div>

        </div>

      </div>
    </main>
  );
}