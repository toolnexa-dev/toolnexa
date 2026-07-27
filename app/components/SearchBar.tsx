"use client";

import { Search } from "lucide-react";
import { useState } from "react";

const tools = [
  "Merge PDF",
  "Split PDF",
  "Compress PDF",
  "PDF to Word",
  "Word to PDF",
  "Image Compressor",
  "Image Converter",
  "QR Generator",
  "QR Scanner",
  "Word Counter",
  "Case Converter",
  "Password Generator",
  "JSON Formatter",
  "JSON Validator",
  "JWT Decoder",
  "Base64 Encoder",
  "HTML Formatter",
  "CSS Minifier",
  "JS Minifier",
  "UUID Generator",
];

export default function SearchBar() {
  const [query, setQuery] = useState("");

  const filtered = tools.filter((tool) =>
    tool.toLowerCase().includes(query.toLowerCase())
  );

  return (
    <section className="bg-slate-950 px-6 py-16">

      <div className="mx-auto max-w-4xl">

        <h2 className="mb-8 text-center text-4xl font-bold text-white">
          Find Your Tool
        </h2>

        <div className="relative">

          <Search
            size={22}
            className="absolute left-5 top-1/2 -translate-y-1/2 text-cyan-400"
          />

          <input
            type="text"
            placeholder="Search PDF, Image, Text or Developer tools..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            className="w-full rounded-2xl border border-cyan-500/20 bg-slate-900 py-5 pl-14 pr-5 text-lg text-white outline-none transition focus:border-cyan-400"
          />

        </div>

        {query && (
          <div className="mt-6 rounded-2xl border border-cyan-500/20 bg-slate-900">

            {filtered.length > 0 ? (
              filtered.map((tool) => (
                <div
                  key={tool}
                  className="cursor-pointer border-b border-slate-800 px-5 py-4 transition hover:bg-slate-800 last:border-none"
                >
                  {tool}
                </div>
              ))
            ) : (
              <div className="px-5 py-5 text-center text-gray-400">
                No tools found.
              </div>
            )}

          </div>
        )}

      </div>

    </section>
  );
}