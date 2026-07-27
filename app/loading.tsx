export default function Loading() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-background">
      <div className="flex flex-col items-center gap-5">

        {/* Logo Loader */}
        <div className="relative">
          <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center animate-pulse">
            <span className="text-white text-2xl font-bold">
              T
            </span>
          </div>

          <div className="absolute inset-0 rounded-2xl border-4 border-blue-400 animate-spin opacity-30"></div>
        </div>

        {/* Brand */}
        <div className="text-center">
          <h2 className="text-2xl font-bold">
            ToolNexa
          </h2>

          <p className="text-sm text-gray-500 mt-1">
            Loading powerful AI tools...
          </p>
        </div>

        {/* Loading dots */}
        <div className="flex gap-2">
          <span className="w-3 h-3 rounded-full bg-blue-500 animate-bounce"></span>
          <span className="w-3 h-3 rounded-full bg-purple-500 animate-bounce [animation-delay:150ms]"></span>
          <span className="w-3 h-3 rounded-full bg-pink-500 animate-bounce [animation-delay:300ms]"></span>
        </div>

      </div>
    </div>
  );
}