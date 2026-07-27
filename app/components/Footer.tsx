"use client";

import Link from "next/link";
import {
  Wrench,
  Mail,
  ArrowUp,
  Heart,
} from "lucide-react";

export default function Footer() {
  const scrollTop = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  return (
    <footer className="border-t border-cyan-500/20 bg-slate-950">

      <div className="mx-auto max-w-7xl px-6 py-16">

        <div className="grid gap-12 md:grid-cols-4">

          {/* Logo */}

          <div>

            <div className="flex items-center gap-3">

              <div className="rounded-xl bg-cyan-500 p-2 text-black">
                <Wrench size={22} />
              </div>

              <h2 className="text-2xl font-bold text-white">
                Tool<span className="text-cyan-400">Nexa</span>
              </h2>

            </div>

            <p className="mt-5 leading-7 text-gray-400">
              Free online PDF, Image, Text and Developer
              tools. Fast, secure and easy to use.
            </p>

          </div>


          {/* Categories */}

          <div>

            <h3 className="mb-5 text-lg font-bold text-white">
              Categories
            </h3>

            <div className="space-y-3">

              <Link
                href="/pdf"
                className="block text-gray-400 hover:text-cyan-400"
              >
                PDF Tools
              </Link>

              <Link
                href="/image"
                className="block text-gray-400 hover:text-cyan-400"
              >
                Image Tools
              </Link>

              <Link
                href="/text"
                className="block text-gray-400 hover:text-cyan-400"
              >
                Text Tools
              </Link>

              <Link
                href="/developer"
                className="block text-gray-400 hover:text-cyan-400"
              >
                Developer Tools
              </Link>

            </div>

          </div>


          {/* Company */}

          <div>

            <h3 className="mb-5 text-lg font-bold text-white">
              Company
            </h3>

            <div className="space-y-3">

              <Link
                href="/about"
                className="block text-gray-400 hover:text-cyan-400"
              >
                About
              </Link>

              <Link
                href="/contact"
                className="block text-gray-400 hover:text-cyan-400"
              >
                Contact
              </Link>

              <Link
                href="/privacy"
                className="block text-gray-400 hover:text-cyan-400"
              >
                Privacy Policy
              </Link>

              <Link
                href="/terms"
                className="block text-gray-400 hover:text-cyan-400"
              >
                Terms & Conditions
              </Link>

            </div>

          </div>


          {/* Connect */}

          <div>

            <h3 className="mb-5 text-lg font-bold text-white">
              Connect
            </h3>

            <div className="space-y-4">

              <div className="flex items-center gap-3 text-gray-400">

                <Mail size={18} />

                support@toolnexa.com

              </div>


              <div className="flex items-center gap-3 text-gray-400">

                <span className="text-lg">
                  ⚙️
                </span>

                github.com/toolnexa

              </div>

            </div>

          </div>


        </div>


        {/* Bottom */}

        <div className="mt-14 flex flex-col items-center justify-between gap-5 border-t border-cyan-500/20 pt-8 md:flex-row">

          <p className="flex items-center gap-2 text-gray-400">

            © {new Date().getFullYear()} ToolNexa

            <Heart
              size={16}
              className="fill-red-500 text-red-500"
            />

            Made with passion.

          </p>


          <button
            onClick={scrollTop}
            className="flex items-center gap-2 rounded-xl bg-cyan-500 px-5 py-3 font-semibold text-black transition hover:bg-cyan-400"
          >

            Back to Top

            <ArrowUp size={18} />

          </button>


        </div>


      </div>

    </footer>
  );
}