"use client";

export default function GlobalError({
  reset,
}: {
  reset: () => void;
}) {
  return (
    <html>
      <body>
        <div className="min-h-screen flex items-center justify-center bg-black text-white px-6">
          <div className="text-center max-w-md">

            {/* Logo */}
            <div className="mx-auto mb-6 w-20 h-20 rounded-2xl bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center">
              <span className="text-4xl font-bold">
                T
              </span>
            </div>

            <h1 className="text-3xl font-bold mb-4">
              ToolNexa is unavailable
            </h1>

            <p className="text-gray-400 mb-8">
              A critical error occurred.
              Please try again.
            </p>

            <button
              onClick={() => reset()}
              className="px-6 py-3 rounded-xl bg-white text-black font-semibold hover:opacity-80 transition"
            >
              Reload ToolNexa
            </button>

          </div>
        </div>
      </body>
    </html>
  );
}