import Link from "next/link";
import { ArrowLeft, ShieldCheck } from "lucide-react";

export const metadata = {
  title: "Privacy Policy | ToolNexa",
  description: "ToolNexa Privacy Policy",
};

export default function PrivacyPage() {
  return (
    <main className="min-h-screen bg-slate-950 text-white">

      <section className="mx-auto max-w-5xl px-6 py-20">

        <Link
          href="/"
          className="mb-10 inline-flex items-center gap-2 text-cyan-400 hover:text-cyan-300"
        >
          <ArrowLeft size={18} />
          Back to Home
        </Link>

        <div className="mb-10 flex items-center gap-4">

          <div className="rounded-2xl bg-cyan-500/10 p-4">
            <ShieldCheck size={40} className="text-cyan-400" />
          </div>

          <div>
            <h1 className="text-5xl font-extrabold">
              Privacy Policy
            </h1>

            <p className="mt-2 text-gray-400">
              Last Updated: July 2026
            </p>
          </div>

        </div>

        <div className="space-y-10 rounded-3xl border border-cyan-500/20 bg-slate-900 p-10">

          <section>

            <h2 className="text-2xl font-bold">
              1. Introduction
            </h2>

            <p className="mt-4 leading-8 text-gray-400">
              ToolNexa respects your privacy. This Privacy Policy explains
              how we collect, use and protect your information when you use
              our website and online tools.
            </p>

          </section>

          <section>

            <h2 className="text-2xl font-bold">
              2. Information We Collect
            </h2>

            <ul className="mt-4 list-disc space-y-2 pl-6 text-gray-400">
              <li>Basic usage statistics.</li>
              <li>Browser and device information.</li>
              <li>Pages visited and time spent.</li>
              <li>Files processed only when required by a tool.</li>
            </ul>

          </section>

          <section>

            <h2 className="text-2xl font-bold">
              3. File Privacy
            </h2>

            <p className="mt-4 leading-8 text-gray-400">
              Most ToolNexa tools process files directly inside your browser.
              We do not permanently store uploaded files unless clearly stated
              by a specific tool.
            </p>

          </section>

          <section>

            <h2 className="text-2xl font-bold">
              4. Cookies
            </h2>

            <p className="mt-4 leading-8 text-gray-400">
              We may use cookies to improve user experience, remember
              preferences and analyze website traffic.
            </p>

          </section>

          <section>

            <h2 className="text-2xl font-bold">
              5. Third-Party Services
            </h2>

            <p className="mt-4 leading-8 text-gray-400">
              ToolNexa may use third-party services such as analytics,
              advertising or hosting providers. These services have their own
              privacy policies.
            </p>

          </section>

          <section>

            <h2 className="text-2xl font-bold">
              6. Data Security
            </h2>

            <p className="mt-4 leading-8 text-gray-400">
              We take reasonable measures to protect your information from
              unauthorized access, alteration or disclosure.
            </p>

          </section>

          <section>

            <h2 className="text-2xl font-bold">
              7. Children's Privacy
            </h2>

            <p className="mt-4 leading-8 text-gray-400">
              ToolNexa is not intended for children under the age of 13. We
              do not knowingly collect personal information from children.
            </p>

          </section>

          <section>

            <h2 className="text-2xl font-bold">
              8. Changes to This Policy
            </h2>

            <p className="mt-4 leading-8 text-gray-400">
              We may update this Privacy Policy from time to time. Changes
              will be posted on this page.
            </p>

          </section>

          <section>

            <h2 className="text-2xl font-bold">
              9. Contact Us
            </h2>

            <p className="mt-4 leading-8 text-gray-400">
              If you have questions regarding this Privacy Policy, please
              contact us at:
            </p>

            <p className="mt-4 font-semibold text-cyan-400">
              support@toolnexa.com
            </p>

          </section>

        </div>

      </section>

    </main>
  );
}