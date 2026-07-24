export default function Hero() {
  return (
    <section className="px-6 py-24 text-center">
      <span className="rounded-full bg-cyan-500/20 px-4 py-2 text-cyan-400">
        🚀 Welcome to ToolNexa
      </span>

      <h1 className="mt-8 text-6xl font-extrabold">
        All Your <span className="text-cyan-400">AI Tools</span> in One Place
      </h1>

      <p className="mx-auto mt-6 max-w-3xl text-xl text-gray-400">
        PDF Tools, Image Tools, AI Tools, Text Tools, Developer Tools and Utility Tools —
        all in one modern platform.
      </p>

      <div className="mt-10 flex justify-center gap-4">
        <button className="rounded-xl bg-cyan-500 px-6 py-3 font-bold hover:bg-cyan-400">
          Explore Tools
        </button>

        <button className="rounded-xl border border-gray-700 px-6 py-3 hover:border-cyan-400">
          View Pricing
        </button>
      </div>
    </section>
  );
}