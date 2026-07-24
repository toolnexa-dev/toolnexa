export default function FeaturedTools() {
  const tools = [
    "PDF Merger",
    "PDF Splitter",
    "Image Compressor",
    "Background Remover",
    "AI Writer",
    "QR Code Generator",
  ];

  return (
    <section className="px-6 py-20">
      <div className="mx-auto max-w-6xl">
        <h2 className="mb-10 text-center text-4xl font-bold">
          Featured Tools
        </h2>

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {tools.map((tool) => (
            <div
              key={tool}
              className="rounded-2xl border border-gray-800 bg-slate-900 p-6 transition hover:border-cyan-400"
            >
              <h3 className="text-2xl font-bold">{tool}</h3>

              <p className="mt-3 text-gray-400">
                Fast, secure and easy to use.
              </p>

              <button className="mt-6 rounded-lg bg-cyan-500 px-5 py-2 font-semibold hover:bg-cyan-600">
                Open Tool
              </button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}