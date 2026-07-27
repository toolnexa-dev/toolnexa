"use client";

import { Loader2 } from "lucide-react";

interface LoadingOverlayProps {
  show: boolean;
  message?: string;
}

export default function LoadingOverlay({
  show,
  message = "Processing...",
}: LoadingOverlayProps) {
  if (!show) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 backdrop-blur-sm">

      <div className="rounded-3xl bg-slate-900 px-10 py-8 shadow-2xl">

        <div className="flex flex-col items-center">

          <Loader2
            size={48}
            className="animate-spin text-cyan-400"
          />

          <h2 className="mt-6 text-2xl font-bold text-white">
            {message}
          </h2>

          <p className="mt-2 text-gray-400">
            Please wait...
          </p>

        </div>

      </div>

    </div>
  );
}