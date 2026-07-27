import Link from "next/link";
import {
  FileText,
  ImageIcon,
  Type,
  Code2,
  ArrowRight,
} from "lucide-react";

const categories = [
  {
    title: "PDF Tools",
    description: "Merge, Split, Compress and Convert PDF files.",
    href: "/pdf",
    icon: FileText,
    color: "from-red-500 to-pink-500",
  },
  {
    title: "Image Tools",
    description: "Compress, Resize, Crop and Convert images.",
    href: "/image",
    icon: ImageIcon,
    color: "from-green-500 to-emerald-500",
  },
  {
    title: "Text Tools",
    description: "Word Counter, Case Converter and Text Utilities.",
    href: "/text",
    icon: Type,
    color: "from-yellow-500 to-orange-500",
  },
  {
    title: "Developer Tools",
    description: "JSON, JWT, UUID, Base64 and more.",
    href: "/developer",
    icon: Code2,
    color: "from-cyan-500 to-blue-500",
  },
];

export default function CategoryGrid() {
  return (
    <section className="bg-slate-950 py-20 px-6">
      <div className="mx-auto max-w-7xl">

        <div className="text-center">
          <h2 className="text-4xl font-bold text-white">
            Browse Categories
          </h2>

          <p className="mt-4 text-gray-400 text-lg">
            Choose a category and explore powerful free online tools.
          </p>
        </div>

        <div className="mt-14 grid gap-8 md:grid-cols-2 xl:grid-cols-4">

          {categories.map((category) => {
            const Icon = category.icon;

            return (
              <Link
                key={category.title}
                href={category.href}
                className="group rounded-3xl border border-cyan-500/20 bg-slate-900 p-8 transition-all duration-300 hover:-translate-y-2 hover:border-cyan-400 hover:shadow-2xl hover:shadow-cyan-500/10"
              >

                <div
                  className={`mb-6 inline-flex rounded-2xl bg-gradient-to-r ${category.color} p-4`}
                >
                  <Icon size={36} className="text-white" />
                </div>

                <h3 className="text-2xl font-bold text-white">
                  {category.title}
                </h3>

                <p className="mt-4 leading-7 text-gray-400">
                  {category.description}
                </p>

                <div className="mt-8 flex items-center gap-2 font-semibold text-cyan-400">

                  Explore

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