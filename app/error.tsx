"use client";

import { useEffect } from "react";

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {

  useEffect(() => {
    console.error("ToolNexa Error:", error);
  }, [error]);

  return (
    <div className="min-h-screen flex items-center justify-center bg-background px-6">
      <div className="text-center max-w-md">

        {/* Error Icon */}
        <div className="mx-auto mb-6 w-20 h-20 rounded-full bg-red-100 dark:bg-red-900/30 flex items-center justify-center">
          <span className="text-4xl">
            ⚠️
          </span>
        </div>

        <h1 className="text-3xl font-bold mb-3">
          Something went wrong
        </h1>

        <p className="text-gray-500 mb-8">
          ToolNexa faced an unexpected error.
          Please try again.
        </p>

        <button
          onClick={() => reset()}
          className="px-6 py-3 rounded-xl bg-black text-white hover:opacity-80 transition"
        >
          Try Again
        </button>

        <p className="mt-8 text-sm text-gray-400">
          ToolNexa AI Tools Platform
        </p>

      </div>
    </div>
  );
}