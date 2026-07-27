import Link from "next/link";
import { ArrowLeft, ShieldCheck, Zap, Globe, Heart } from "lucide-react";

export const metadata = {
  title: "About | ToolNexa",
  description: "Learn more about ToolNexa and our free online tools.",
};

export default function AboutPage() {
  return (
    <main className="min-h-screen bg-slate-950 text-white">

      <section className="mx-auto max-w-6xl px-6 py-20">

        <Link
          href="/"
          className="mb-10 inline-flex items-center gap-2 text-cyan-400 hover:text-cyan-300"
        >
          <ArrowLeft size={18} />
          Back to Home
        </Link>

        <h1 className="text-5xl font-extrabold">
          About{" "}
          <span className="text-cyan-400">
            ToolNexa
          </span>
        </h1>

        <p className="mt-6 max-w-3xl text-lg leading-8 text-gray-400">
          ToolNexa is a modern collection of free online utilities that helps
          users work with PDF, Image, Text, QR Code and Developer tools from
          one place. Our goal is to make everyday tasks simple, fast and
          secure without requiring software installation.
        </p>

      </section>

      <section className="mx-auto grid max-w-6xl gap-8 px-6 pb-20 md:grid-cols-2 lg:grid-cols-4">

        <div className="rounded-3xl border border-cyan-500/20 bg-slate-900 p-8">

          <Zap className="mb-5 text-cyan-400" size={40} />

          <h2 className="text-xl font-bold">
            Fast
          </h2>

          <p className="mt-3 text-gray-400">
            Most tools process your files directly in your browser for a faster
            experience.
          </p>

        </div>

        <div className="rounded-3xl border border-cyan-500/20 bg-slate-900 p-8">

          <ShieldCheck className="mb-5 text-green-400" size={40} />

          <h2 className="text-xl font-bold">
            Secure
          </h2>

          <p className="mt-3 text-gray-400">
            Your privacy is important. We aim to minimize file storage and keep
            your data protected.
          </p>

        </div>

        <div className="rounded-3xl border border-cyan-500/20 bg-slate-900 p-8">

          <Globe className="mb-5 text-blue-400" size={40} />

          <h2 className="text-xl font-bold">
            Anywhere
          </h2>

          <p className="mt-3 text-gray-400">
            Access ToolNexa from desktop, tablet or mobile without installing
            any software.
          </p>

        </div>

        <div className="rounded-3xl border border-cyan-500/20 bg-slate-900 p-8">

          <Heart className="mb-5 text-red-400" size={40} />

          <h2 className="text-xl font-bold">
            Free
          </h2>

          <p className="mt-3 text-gray-400">
            We believe useful online tools should be available to everyone at
            no cost.
          </p>

        </div>

      </section>

      <section className="mx-auto max-w-6xl px-6 pb-24">

        <div className="rounded-3xl border border-cyan-500/20 bg-slate-900 p-10">

          <h2 className="text-3xl font-bold">
            Our Mission
          </h2>

          <p className="mt-6 leading-8 text-gray-400">
            Our mission is to build one trusted platform where anyone can
            convert, edit, compress and manage documents, images and developer
            resources quickly and safely. We continue to add new tools and
            improve the user experience with every update.
          </p>

        </div>

      </section>

    </main>
  );
}