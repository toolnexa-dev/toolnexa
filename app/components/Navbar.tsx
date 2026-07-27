"use client";

import Link from "next/link";
import { useState } from "react";
import { Menu, X, Wrench } from "lucide-react";

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-cyan-500/20 bg-slate-950/80 backdrop-blur-xl">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-6">

        {/* Logo */}
        <Link href="/" className="flex items-center gap-3">
          <div className="rounded-xl bg-cyan-500 p-2 text-black">
            <Wrench size={22} />
          </div>

          <h1 className="text-2xl font-bold text-white">
            Tool<span className="text-cyan-400">Nexa</span>
          </h1>
        </Link>

        {/* Desktop Menu */}
        <nav className="hidden items-center gap-8 md:flex">

          <Link
            href="/pdf"
            className="text-gray-300 transition hover:text-cyan-400"
          >
            PDF
          </Link>

          <Link
            href="/image"
            className="text-gray-300 transition hover:text-cyan-400"
          >
            Image
          </Link>

          <Link
            href="/text"
            className="text-gray-300 transition hover:text-cyan-400"
          >
            Text
          </Link>

          <Link
            href="/developer"
            className="text-gray-300 transition hover:text-cyan-400"
          >
            Developer
          </Link>

          <Link
            href="/about"
            className="text-gray-300 transition hover:text-cyan-400"
          >
            About
          </Link>

          <Link
            href="/contact"
            className="text-gray-300 transition hover:text-cyan-400"
          >
            Contact
          </Link>

        </nav>

        {/* Desktop Button */}
        <div className="hidden md:block">
          <Link
            href="/pdf"
            className="rounded-xl bg-cyan-500 px-5 py-2.5 font-semibold text-black transition hover:bg-cyan-400"
          >
            Explore Tools
          </Link>
        </div>

        {/* Mobile Menu Button */}
        <button
          className="text-white md:hidden"
          onClick={() => setMenuOpen(!menuOpen)}
        >
          {menuOpen ? <X size={28} /> : <Menu size={28} />}
        </button>

      </div>

      {/* Mobile Menu */}
      {menuOpen && (
        <div className="border-t border-cyan-500/20 bg-slate-950 md:hidden">
          <div className="flex flex-col px-6 py-5">

            <Link
              href="/pdf"
              className="py-3 text-gray-300 hover:text-cyan-400"
              onClick={() => setMenuOpen(false)}
            >
              PDF Tools
            </Link>

            <Link
              href="/image"
              className="py-3 text-gray-300 hover:text-cyan-400"
              onClick={() => setMenuOpen(false)}
            >
              Image Tools
            </Link>

            <Link
              href="/text"
              className="py-3 text-gray-300 hover:text-cyan-400"
              onClick={() => setMenuOpen(false)}
            >
              Text Tools
            </Link>

            <Link
              href="/developer"
              className="py-3 text-gray-300 hover:text-cyan-400"
              onClick={() => setMenuOpen(false)}
            >
              Developer Tools
            </Link>

            <Link
              href="/about"
              className="py-3 text-gray-300 hover:text-cyan-400"
              onClick={() => setMenuOpen(false)}
            >
              About
            </Link>

            <Link
              href="/contact"
              className="py-3 text-gray-300 hover:text-cyan-400"
              onClick={() => setMenuOpen(false)}
            >
              Contact
            </Link>

            <Link
              href="/pdf"
              className="mt-5 rounded-xl bg-cyan-500 py-3 text-center font-semibold text-black transition hover:bg-cyan-400"
              onClick={() => setMenuOpen(false)}
            >
              Explore Tools
            </Link>

          </div>
        </div>
      )}
    </header>
  );
}