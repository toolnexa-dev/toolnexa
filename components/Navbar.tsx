export default function Navbar() {
  return (
    <nav className="flex items-center justify-between border-b border-slate-800 px-8 py-5">
      {/* Logo */}
      <h1 className="text-2xl font-bold text-cyan-400">
        ToolNexa
      </h1>

      {/* Menu */}
      <div className="hidden md:flex gap-8 text-white font-medium">
        <a href="#" className="hover:text-cyan-400 transition">
          Home
        </a>
        <a href="#" className="hover:text-cyan-400 transition">
          Tools
        </a>
        <a href="#" className="hover:text-cyan-400 transition">
          Pricing
        </a>
        <a href="#" className="hover:text-cyan-400 transition">
          Blog
        </a>
        <a href="#" className="hover:text-cyan-400 transition">
          Contact
        </a>
      </div>

      {/* Button */}
      <button className="rounded-lg bg-cyan-500 px-5 py-2 font-semibold text-white hover:bg-cyan-600 transition">
        Sign In
      </button>
    </nav>
  );
}