export default function PDFPage() {
  return (
    <main className="min-h-screen bg-gray-950 text-white px-6 py-20">
      <div className="max-w-6xl mx-auto">

        <h1 className="text-5xl font-bold">
          PDF <span className="text-cyan-400">Tools</span>
        </h1>

        <p className="mt-4 text-gray-400">
          Choose a PDF tool below.
        </p>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mt-10">

          <div className="bg-slate-900 rounded-2xl p-6">
            <h2 className="text-2xl font-bold">
              Merge PDF
            </h2>

            <p className="mt-3 text-gray-400">
              Combine multiple PDF files into one.
            </p>

            <button className="mt-5 rounded-lg bg-cyan-500 px-5 py-2 hover:bg-cyan-600">
              Open Tool
            </button>
          </div>

          <div className="bg-slate-900 rounded-2xl p-6">
            <h2 className="text-2xl font-bold">
              Split PDF
            </h2>

            <p className="mt-3 text-gray-400">
              Split one PDF into multiple files.
            </p>

            <button className="mt-5 rounded-lg bg-cyan-500 px-5 py-2 hover:bg-cyan-600">
              Open Tool
            </button>
          </div>

          <div className="bg-slate-900 rounded-2xl p-6">
            <h2 className="text-2xl font-bold">
              Compress PDF
            </h2>

            <p className="mt-3 text-gray-400">
              Reduce PDF file size quickly.
            </p>

            <button className="mt-5 rounded-lg bg-cyan-500 px-5 py-2 hover:bg-cyan-600">
              Open Tool
            </button>
          </div>

        </div>

      </div>
    </main>
  );
}