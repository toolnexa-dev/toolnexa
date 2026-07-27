import Link from "next/link";
import {
  FileText,
  Image,
  QrCode,
  Type,
  Lock,
  Code2,
  ArrowRight,
  FileCode2,
} from "lucide-react";

const tools = [
  {
    title: "Merge PDF",
    description: "Combine multiple PDF files into one.",
    href: "/pdf/merge",
    icon: FileText,
    color: "from-red-500 to-pink-500",
  },
  {
    title: "Compress Image",
    description: "Reduce image size without losing quality.",
    href: "/image/compress",
    icon: Image,
    color: "from-green-500 to-emerald-500",
  },
  {
    title: "QR Generator",
    description: "Generate QR Codes instantly.",
    href: "/qr/generator",
    icon: QrCode,
    color: "from-cyan-500 to-blue-500",
  },
  {
    title: "Word Counter",
    description: "Count words and characters easily.",
    href: "/text/word-counter",
    icon: Type,
    color: "from-yellow-500 to-orange-500",
  },
  {
    title: "JSON Formatter",
    description: "Format and validate JSON.",
    href: "/developer/json-tool",
    icon: FileCode2,
    color: "from-blue-500 to-indigo-500",
  },
  {
    title: "JWT Decoder",
    description: "Decode JWT Tokens securely.",
    href: "/developer/jwt-decoder",
    icon: Lock,
    color: "from-purple-500 to-pink-500",
  },
  {
    title: "UUID Generator",
    description: "Generate unique UUIDs instantly.",
    href: "/developer/uuid-generator",
    icon: Code2,
    color: "from-cyan-500 to-sky-500",
  },
  {
    title: "Password Generator",
    description: "Generate strong secure passwords.",
    href: "/developer/password-generator",
    icon: Lock,
    color: "from-orange-500 to-red-500",
  },
];

export default function PopularTools() {
  return (
    <section className="bg-slate-950 px-6 py-20">
      <div className="mx-auto max-w-7xl">

        <div className="text-center">
          <h2 className="text-4xl font-bold text-white">
            Popular Tools
          </h2>

          <p className="mt-4 text-lg text-gray-400">
            Most frequently used tools by ToolNexa users.
          </p>
        </div>

        <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">

          {tools.map((tool) => {
            const Icon = tool.icon;

            return (
              <Link
                key={tool.title}
                href={tool.href}
                className="group rounded-3xl border border-cyan-500/20 bg-slate-900 p-7 transition-all duration-300 hover:-translate-y-2 hover:border-cyan-400 hover:shadow-2xl hover:shadow-cyan-500/10"
              >
                <div
                  className={`mb-6 inline-flex rounded-2xl bg-gradient-to-r ${tool.color} p-4`}
                >
                  <Icon size={34} className="text-white" />
                </div>

                <h3 className="text-xl font-bold text-white">
                  {tool.title}
                </h3>

                <p className="mt-3 text-sm leading-6 text-gray-400">
                  {tool.description}
                </p>

                <div className="mt-6 flex items-center gap-2 font-semibold text-cyan-400">

                  Open Tool

                  <ArrowRight
                    size={18}
                    className="transition group-hover:translate-x-1"
                  />

                </div>
              </Link>
            );
          })}

        </div>

      </div>
    </section>
  );
}