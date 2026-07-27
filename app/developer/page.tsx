import Link from "next/link";

const tools = [
  {
    title: "Password Generator",
    href: "/developer/password-generator",
    description: "Generate secure passwords instantly.",
  },
  {
    title: "UUID Generator",
    href: "/developer/uuid-generator",
    description: "Generate random UUIDs.",
  },
  {
    title: "Base64 Encoder",
    href: "/developer/base64-encoder",
    description: "Encode & Decode Base64.",
  },
  {
    title: "URL Encoder",
    href: "/developer/url-encoder",
    description: "Encode & Decode URLs.",
  },
  {
    title: "JSON Tool",
    href: "/developer/json-tool",
    description: "Format and validate JSON.",
  },
  {
    title: "JWT Decoder",
    href: "/developer/jwt-decoder",
    description: "Decode JWT tokens.",
  },
  {
    title: "Hash Generator",
    href: "/developer/hash-generator",
    description: "Generate SHA-1 & SHA-256 hashes.",
  },
  {
    title: "HTML Tool",
    href: "/developer/html-tool",
    description: "Format & Minify HTML.",
  },
  {
    title: "CSS Tool",
    href: "/developer/css-tool",
    description: "Format & Minify CSS.",
  },
  {
    title: "JavaScript Tool",
    href: "/developer/javascript-tool",
    description: "Format & Minify JavaScript.",
  },
  {
    title: "Regex Tester",
    href: "/developer/regex-tester",
    description: "Test Regular Expressions.",
  },
  {
    title: "Color Converter",
    href: "/developer/color-converter",
    description: "Convert HEX & RGB colors.",
  },
  {
    title: "Timestamp Converter",
    href: "/developer/timestamp-converter",
    description: "Convert Unix Timestamp.",
  },
  {
    title: "Markdown Preview",
    href: "/developer/markdown-preview",
    description: "Live Markdown editor.",
  },
  {
    title: "Diff Checker",
    href: "/developer/diff-checker",
    description: "Compare two texts.",
  },
  {
    title: "XML Tool",
    href: "/developer/xml-tool",
    description: "Format & Minify XML.",
  },
  {
    title: "YAML Tool",
    href: "/developer/yaml-tool",
    description: "Format YAML files.",
  },
];

export default function DeveloperPage() {
  return (
    <main className="min-h-screen bg-gray-950 text-white px-6 py-20">
      <div className="mx-auto max-w-7xl">

        <h1 className="text-5xl font-bold">
          Developer <span className="text-cyan-400">Tools</span>
        </h1>

        <p className="mt-4 text-gray-400 text-lg">
          Professional developer utilities for coding, debugging and productivity.
        </p>

        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">

          {tools.map((tool) => (
            <Link
              key={tool.href}
              href={tool.href}
              className="rounded-2xl border border-cyan-500 bg-slate-900 p-6 transition hover:border-cyan-300 hover:bg-slate-800 hover:scale-[1.03]"
            >
              <h2 className="text-xl font-bold text-cyan-400">
                {tool.title}
              </h2>

              <p className="mt-3 text-sm text-gray-400">
                {tool.description}
              </p>

              <div className="mt-6 inline-flex items-center rounded-lg bg-cyan-500 px-4 py-2 font-semibold text-black">
                Open Tool →
              </div>
            </Link>
          ))}

        </div>

      </div>
    </main>
  );
}