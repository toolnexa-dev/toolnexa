import Link from "next/link";
import { ArrowRight } from "lucide-react";

export default function CTA() {
  return (
    <section className="bg-slate-950 px-6 py-24">

      <div className="mx-auto max-w-6xl overflow-hidden rounded-3xl border border-cyan-500/20 bg-gradient-to-r from-cyan-500/10 via-slate-900 to-cyan-500/10 p-12 text-center">

        <h2 className="text-4xl font-extrabold text-white md:text-5xl">
          Ready to Boost Your Productivity?
        </h2>

        <p className="mx-auto mt-6 max-w-2xl text-lg leading-8 text-gray-400">
          Access powerful PDF, Image, Text and Developer tools for free.
          No signup. No installation. Fast, secure and available anytime.
        </p>

        <div className="mt-10 flex flex-col items-center justify-center gap-5 sm:flex-row">

          <Link
            href="/pdf"
            className="flex items-center gap-2 rounded-2xl bg-cyan-500 px-8 py-4 font-semibold text-black transition hover:bg-cyan-400"
          >
            Explore PDF Tools
            <ArrowRight size={20} />
          </Link>

          <Link
            href="/developer"
            className="rounded-2xl border border-cyan-500/20 px-8 py-4 font-semibold text-white transition hover:border-cyan-400 hover:bg-slate-800"
          >
            Browse All Tools
          </Link>

        </div>

      </div>

    </section>
  );
}