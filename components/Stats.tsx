export default function Stats() {
  return (
    <section className="py-16 bg-slate-900">
      <div className="mx-auto max-w-6xl grid grid-cols-2 md:grid-cols-4 gap-8 text-center">

        <div>
          <h2 className="text-4xl font-bold text-cyan-400">100+</h2>
          <p className="mt-2 text-gray-400">Tools</p>
        </div>

        <div>
          <h2 className="text-4xl font-bold text-cyan-400">10K+</h2>
          <p className="mt-2 text-gray-400">Users</p>
        </div>

        <div>
          <h2 className="text-4xl font-bold text-cyan-400">24/7</h2>
          <p className="mt-2 text-gray-400">Available</p>
        </div>

        <div>
          <h2 className="text-4xl font-bold text-cyan-400">99.9%</h2>
          <p className="mt-2 text-gray-400">Uptime</p>
        </div>

      </div>
    </section>
  );
}