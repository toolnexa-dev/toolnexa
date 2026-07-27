"use client";

import Link from "next/link";
import { ArrowRight, ShieldCheck, Zap, Wrench } from "lucide-react";

export default function Hero() {
  return (
    <section className="relative overflow-hidden bg-slate-950">

      {/* Background Glow */}
      <div className="absolute -top-32 left-1/2 h-[500px] w-[500px] -translate-x-1/2 rounded-full bg-cyan-500/10 blur-3xl" />

      <div className="relative mx-auto flex max-w-7xl flex-col items-center px-6 py-24 text-center">

        {/* Badge */}
        <div className="mb-6 flex items-center gap-2 rounded-full border border-cyan-500/20 bg-cyan-500/10 px-5 py-2 text-cyan-400">

          <Zap size={18} />

          <span className="text-sm font-semibold">
            40+ Free Online Tools
          </span>

        </div>

        {/* Heading */}

        <h1 className="max-w-4xl text-5xl font-extrabold leading-tight text-white md:text-7xl">

          All Your

          <span className="text-cyan-400"> PDF, Image, Text </span>

          & Developer Tools

          <br />

          In One Place

        </h1>

        {/* Subtitle */}

        <p className="mt-8 max-w-2xl text-lg leading-8 text-gray-400">

          ToolNexa helps you edit PDFs, compress images,
          convert files, generate QR codes and use powerful
          developer utilities — all free and directly in your browser.

        </p>

        {/* Buttons */}

        <div className="mt-12 flex flex-col gap-4 sm:flex-row">

          <Link
            href="/pdf"
            className="flex items-center justify-center gap-2 rounded-2xl bg-cyan-500 px-8 py-4 text-lg font-semibold text-black transition hover:bg-cyan-400"
          >
            Explore Tools

            <ArrowRight size={20} />
          </Link>

          <Link
            href="/about"
            className="rounded-2xl border border-cyan-500/20 px-8 py-4 text-lg font-semibold text-white transition hover:border-cyan-400 hover:bg-slate-900"
          >
            Learn More
          </Link>

        </div>

        {/* Features */}

        <div className="mt-16 grid w-full max-w-5xl gap-6 md:grid-cols-3">

          <div className="rounded-3xl border border-cyan-500/20 bg-slate-900 p-8">

            <Zap
              className="mx-auto mb-4 text-cyan-400"
              size={40}
            />

            <h3 className="text-xl font-bold">
              Lightning Fast
            </h3>

            <p className="mt-3 text-gray-400">
              Most tools work instantly in your browser.
            </p>

          </div>

          <div className="rounded-3xl border border-cyan-500/20 bg-slate-900 p-8">

            <ShieldCheck
              className="mx-auto mb-4 text-green-400"
              size={40}
            />

            <h3 className="text-xl font-bold">
              Secure
            </h3>

            <p className="mt-3 text-gray-400">
              Your files stay private and protected.
            </p>

          </div>

          <div className="rounded-3xl border border-cyan-500/20 bg-slate-900 p-8">

            <Wrench
              className="mx-auto mb-4 text-cyan-400"
              size={40}
            />

            <h3 className="text-xl font-bold">
              100% Free
            </h3>

            <p className="mt-3 text-gray-400">
              No signup. No installation. Unlimited usage.
            </p>

          </div>

        </div>

      </div>

    </section>
  );
}