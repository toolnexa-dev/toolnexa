export default function SearchBar() {
  return (
    <section className="px-6 py-10">
      <div className="mx-auto max-w-3xl">
        <input
          type="text"
          placeholder="Search AI, PDF, Image, Text or Developer Tools..."
          className="w-full rounded-xl border border-gray-700 bg-gray-900 px-5 py-4 text-white outline-none focus:border-cyan-400"
        />
      </div>
    </section>
  );
}