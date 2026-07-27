import { ReactNode } from "react";

interface ToolLayoutProps {
  title: string;
  description: string;
  children: ReactNode;
}

export default function ToolLayout({
  title,
  description,
  children,
}: ToolLayoutProps) {
  return (
    <main className="min-h-screen bg-slate-950 text-white">
      <div className="mx-auto max-w-6xl px-6 py-16">

        <div className="mb-12 text-center">
          <h1 className="text-5xl font-extrabold">{title}</h1>

          <p className="mt-4 text-lg text-gray-400">
            {description}
          </p>
        </div>

        <div className="rounded-3xl border border-cyan-500/20 bg-slate-900 p-8 shadow-xl">
          {children}
        </div>

      </div>
    </main>
  );
}