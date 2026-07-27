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
    description: "Merge, Split, Compress, Convert PDFs",
    icon: FileText,
    href: "/pdf",
    color: "text-red-400",
  },
  {
    title: "Image Tools",
    description: "Compress, Resize & Convert Images",
    icon: ImageIcon,
    href: "/image",
    color: "text-green-400",
  },
  {
    title: "Text Tools",
    description: "Word Counter, Case Converter & More",
    icon: Type,
    href: "/text",
    color: "text-yellow-400",
  },
  {
    title: "Developer Tools",
    description: "JSON, JWT, UUID, Base64 & More",
    icon: Code2,
    href: "/developer",
    color: "text-cyan-400",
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

          <p className="mt-4 text-lg text-gray-400">
            Choose your favorite tools by category.
          </p>

        </div>

        <div className="mt-14 grid gap-8 md:grid-cols-2 lg:grid-cols-4">

          {categories.map((category) => {
            const Icon = category.icon;

            return (
              <Link
                key={category.title}
                href={category.href}
                className="group rounded-3xl border border-cyan-500/20 bg-slate-900 p-8 transition hover:-translate-y-2 hover:border-cyan-400 hover:shadow-2xl hover:shadow-cyan-500/10"
              >

                <Icon
                  size={48}
                  className={`${category.color} mb-6`}
                />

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