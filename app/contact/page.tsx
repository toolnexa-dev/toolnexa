import Link from "next/link";
import { ArrowLeft, Mail, MapPin, Phone, Send } from "lucide-react";

export const metadata = {
  title: "Contact | ToolNexa",
  description: "Contact the ToolNexa team.",
};

export default function ContactPage() {
  return (
    <main className="min-h-screen bg-slate-950 text-white">

      <section className="mx-auto max-w-6xl px-6 py-20">

        <Link
          href="/"
          className="mb-10 inline-flex items-center gap-2 text-cyan-400 hover:text-cyan-300"
        >
          <ArrowLeft size={18} />
          Back to Home
        </Link>

        <h1 className="text-5xl font-extrabold">
          Contact{" "}
          <span className="text-cyan-400">ToolNexa</span>
        </h1>

        <p className="mt-5 max-w-3xl text-lg text-gray-400">
          Have a question, suggestion or found a bug? We'd love to hear from
          you.
        </p>

      </section>

      <section className="mx-auto grid max-w-6xl gap-10 px-6 pb-24 lg:grid-cols-2">

        {/* Contact Form */}

        <div className="rounded-3xl border border-cyan-500/20 bg-slate-900 p-8">

          <h2 className="mb-8 text-2xl font-bold">
            Send us a Message
          </h2>

          <form className="space-y-6">

            <div>

              <label className="mb-2 block text-sm text-gray-300">
                Name
              </label>

              <input
                type="text"
                placeholder="Your Name"
                className="w-full rounded-xl border border-slate-700 bg-slate-800 px-4 py-3 outline-none transition focus:border-cyan-400"
              />

            </div>

            <div>

              <label className="mb-2 block text-sm text-gray-300">
                Email
              </label>

              <input
                type="email"
                placeholder="you@example.com"
                className="w-full rounded-xl border border-slate-700 bg-slate-800 px-4 py-3 outline-none transition focus:border-cyan-400"
              />

            </div>

            <div>

              <label className="mb-2 block text-sm text-gray-300">
                Message
              </label>

              <textarea
                rows={6}
                placeholder="Write your message..."
                className="w-full rounded-xl border border-slate-700 bg-slate-800 px-4 py-3 outline-none transition focus:border-cyan-400"
              />

            </div>

            <button
              type="submit"
              className="flex items-center gap-2 rounded-xl bg-cyan-500 px-6 py-3 font-semibold text-black transition hover:bg-cyan-400"
            >
              <Send size={18} />
              Send Message
            </button>

          </form>

        </div>

        {/* Contact Info */}

        <div className="space-y-6">

          <div className="rounded-3xl border border-cyan-500/20 bg-slate-900 p-8">

            <Mail className="mb-4 text-cyan-400" size={34} />

            <h3 className="text-xl font-bold">
              Email
            </h3>

            <p className="mt-3 text-gray-400">
              support@toolnexa.com
            </p>

          </div>

          <div className="rounded-3xl border border-cyan-500/20 bg-slate-900 p-8">

            <Phone className="mb-4 text-green-400" size={34} />

            <h3 className="text-xl font-bold">
              Phone
            </h3>

            <p className="mt-3 text-gray-400">
              +91 7907946468
            </p>

          </div>

          <div className="rounded-3xl border border-cyan-500/20 bg-slate-900 p-8">

            <MapPin className="mb-4 text-red-400" size={34} />

            <h3 className="text-xl font-bold">
              Location
            </h3>

            <p className="mt-3 text-gray-400">
              Kozhikode,Kerala, India
            </p>

          </div>

        </div>

      </section>

    </main>
  );
}