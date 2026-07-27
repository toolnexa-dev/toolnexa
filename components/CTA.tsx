import Link from "next/link";
import { ArrowRight, Sparkles } from "lucide-react";

export default function CTA() {
  return (
    <section className="bg-slate-950 px-6 py-24">

      <div className="mx-auto max-w-6xl overflow-hidden rounded-3xl border border-cyan-500/20 bg-gradient-to-r from-cyan-500/10 via-slate-900 to-cyan-500/10 p-12">

        <div className="flex flex-col items-center text-center">

          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-cyan-500/20 bg-cyan-500/10 px-5 py-2 text-cyan-400">

            <Sparkles size={18} />

            <span className="font-semibold">
              Free Forever
            </span>

          </div>

          <h2 className="max-w-4xl text-4xl font-extrabold text-white md:text-5xl">
            Ready to Boost Your Productivity?
          </h2>

          <p className="mt-6 max-w-2xl text-lg leading-8 text-gray-400">
            Use ToolNexa's fast, secure and completely free online tools
            for PDFs, Images, Text editing and Developer utilities.
            No signup required.
          </p>

          <div className="mt-10 flex flex-col gap-5 sm:flex-row">

            <Link
              href="/pdf"
              className="flex items-center justify-center gap-2 rounded-2xl bg-cyan-500 px-8 py-4 text-lg font-semibold text-black transition duration-300 hover:bg-cyan-400"
            >
              Explore PDF Tools

              <ArrowRight size={20} />

            </Link>

            <Link
              href="/developer"
              className="rounded-2xl border border-cyan-500/20 px-8 py-4 text-lg font-semibold text-white transition duration-300 hover:border-cyan-400 hover:bg-slate-800"
            >
              Browse Developer Tools
            </Link>

          </div>

        </div>

      </div>

    </section>
  );
}