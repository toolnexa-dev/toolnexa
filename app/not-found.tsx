import Link from "next/link";
import { Home } from "lucide-react";

export default function NotFound() {
  return (
    <main className="flex min-h-screen items-center justify-center bg-slate-950 px-6">

      <div className="text-center">

        <h1 className="text-8xl font-extrabold text-cyan-400">
          404
        </h1>

        <h2 className="mt-6 text-4xl font-bold text-white">
          Page Not Found
        </h2>

        <p className="mx-auto mt-5 max-w-xl text-lg text-gray-400">
          Sorry, the page you're looking for doesn't exist or has been moved.
        </p>


        <div className="mt-10">

          <Link
            href="/"
            className="inline-flex items-center justify-center gap-2 rounded-xl bg-cyan-500 px-8 py-4 font-semibold text-black transition hover:bg-cyan-400"
          >
            <Home size={20} />
            Go Home
          </Link>

        </div>

      </div>

    </main>
  );
}