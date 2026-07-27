import Link from "next/link";
import {
  FileText,
  Image,
  QrCode,
  Code2,
  Type,
  Lock,
  ArrowRight,
  FileCode2,
} from "lucide-react";

const tools = [
  {
    title: "Merge PDF",
    icon: FileText,
    href: "/pdf/merge",
    color: "text-red-400",
  },
  {
    title: "Compress Image",
    icon: Image,
    href: "/image/compress",
    color: "text-green-400",
  },
  {
    title: "QR Generator",
    icon: QrCode,
    href: "/qr/generator",
    color: "text-cyan-400",
  },
  {
    title: "Word Counter",
    icon: Type,
    href: "/text/word-counter",
    color: "text-yellow-400",
  },
  {
    title: "JSON Formatter",
    icon: FileCode2,
    href: "/developer/json-tool",
    color: "text-blue-400",
  },
  {
    title: "JWT Decoder",
    icon: Lock,
    href: "/developer/jwt-decoder",
    color: "text-purple-400",
  },
  {
    title: "UUID Generator",
    icon: Code2,
    href: "/developer/uuid-generator",
    color: "text-pink-400",
  },
  {
    title: "Password Generator",
    icon: Lock,
    href: "/text/password-generator",
    color: "text-orange-400",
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
            Most used tools by ToolNexa users.
          </p>
        </div>

        <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">

          {tools.map((tool) => {
            const Icon = tool.icon;

            return (
              <Link
                key={tool.title}
                href={tool.href}
                className="group rounded-2xl border border-cyan-500/20 bg-slate-900 p-6 transition duration-300 hover:-translate-y-2 hover:border-cyan-400 hover:shadow-xl hover:shadow-cyan-500/10"
              >
                <Icon
                  size={42}
                  className={`${tool.color} mb-5`}
                />

                <h3 className="text-xl font-bold text-white">
                  {tool.title}
                </h3>

                <div className="mt-6 flex items-center gap-2 text-cyan-400 font-semibold">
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