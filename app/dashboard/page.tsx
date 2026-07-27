"use client";

import { useState } from "react";
import Link from "next/link";

const tools = [
  {
    name: "Rotate PDF",
    href: "/pdf/rotate",
    description: "Rotate all pages in a PDF.",
  },
  {
    name: "Merge PDF",
    href: "/pdf/merge",
    description: "Combine multiple PDF files into one.",
  },
  {
    name: "Split PDF",
    href: "/pdf/split",
    description: "Extract pages from a PDF.",
  },
  {
    name: "Compress PDF",
    href: "/pdf/compress",
    description: "Reduce PDF file size.",
  },
  {
    name: "Delete PDF Pages",
    href: "/pdf/delete-pages",
    description: "Remove unwanted pages from a PDF.",
  },
  {
    name: "Image to PDF",
    href: "/image/to-pdf",
    description: "Convert JPG and PNG images into PDF.",
  },
  {
    name: "PDF to Image",
    href: "/pdf/to-image",
    description: "Convert PDF pages into images.",
  },
];

export default function DashboardPage() {
  const [search, setSearch] = useState("");

  const filteredTools = tools.filter((tool) =>
    tool.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <main className="min-h-screen bg-gray-950 px-6 py-20 text-white">
      <div className="mx-auto max-w-7xl">
        <h1 className="text-5xl font-bold">
          Tool<span className="text-cyan-400">Nexa</span> Dashboard
        </h1>

        <p className="mt-4 text-gray-400">
          Access all your tools from one place.
        </p>

        {/* Search Bar */}
        <div className="mt-8">
          <input
            type="text"
            placeholder="🔍 Search tools..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full rounded-xl border border-gray-700 bg-slate-900 px-5 py-4 text-white outline-none transition focus:border-cyan-400"
          />
        </div>

        {/* Tool Cards */}
        <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {filteredTools.length > 0 ? (
            filteredTools.map((tool) => (
              <Link
                key={tool.name}
                href={tool.href}
                className="rounded-2xl border border-gray-800 bg-slate-900 p-6 transition duration-300 hover:border-cyan-400 hover:shadow-lg hover:shadow-cyan-500/20"
              >
                <h2 className="text-2xl font-bold">{tool.name}</h2>

                <p className="mt-3 text-gray-400">
                  {tool.description}
                </p>

                <div className="mt-6 inline-flex rounded-lg bg-cyan-500 px-5 py-2 font-semibold text-black">
                  Open Tool →
                </div>
              </Link>
            ))
          ) : (
            <div className="col-span-full text-center text-gray-400 text-xl">
              No tools found.
            </div>
          )}
        </div>
      </div>
    </main>
  );
}