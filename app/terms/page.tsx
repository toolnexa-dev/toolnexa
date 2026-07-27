import Link from "next/link";
import { ArrowLeft, FileText } from "lucide-react";

export const metadata = {
  title: "Terms & Conditions | ToolNexa",
  description: "Read the Terms and Conditions for using ToolNexa.",
};

export default function TermsPage() {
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
            <FileText size={40} className="text-cyan-400" />
          </div>

          <div>
            <h1 className="text-5xl font-extrabold">
              Terms & Conditions
            </h1>

            <p className="mt-2 text-gray-400">
              Last Updated: July 2026
            </p>
          </div>

        </div>

        <div className="space-y-10 rounded-3xl border border-cyan-500/20 bg-slate-900 p-10">

          <section>

            <h2 className="text-2xl font-bold">
              1. Acceptance of Terms
            </h2>

            <p className="mt-4 leading-8 text-gray-400">
              By accessing and using ToolNexa, you agree to comply with these
              Terms and Conditions. If you do not agree with any part of these
              terms, please discontinue using the website.
            </p>

          </section>

          <section>

            <h2 className="text-2xl font-bold">
              2. Use of Our Services
            </h2>

            <p className="mt-4 leading-8 text-gray-400">
              ToolNexa provides free online tools for educational and general
              productivity purposes. You agree not to misuse our services,
              attempt unauthorized access, or use the platform for illegal
              activities.
            </p>

          </section>

          <section>

            <h2 className="text-2xl font-bold">
              3. User Responsibilities
            </h2>

            <ul className="mt-4 list-disc space-y-2 pl-6 text-gray-400">
              <li>Use the website lawfully.</li>
              <li>Do not upload malicious or harmful content.</li>
              <li>Respect intellectual property rights.</li>
              <li>Do not attempt to disrupt our services.</li>
            </ul>

          </section>

          <section>

            <h2 className="text-2xl font-bold">
              4. Intellectual Property
            </h2>

            <p className="mt-4 leading-8 text-gray-400">
              All content, branding, logos, designs and software on ToolNexa
              are protected by applicable intellectual property laws. You may
              not copy, reproduce or redistribute our content without written
              permission.
            </p>

          </section>

          <section>

            <h2 className="text-2xl font-bold">
              5. Disclaimer
            </h2>

            <p className="mt-4 leading-8 text-gray-400">
              ToolNexa is provided "as is" without warranties of any kind. We
              do not guarantee uninterrupted availability or that every tool
              will always produce the desired results.
            </p>

          </section>

          <section>

            <h2 className="text-2xl font-bold">
              6. Limitation of Liability
            </h2>

            <p className="mt-4 leading-8 text-gray-400">
              ToolNexa shall not be liable for any direct, indirect,
              incidental or consequential damages resulting from the use or
              inability to use our services.
            </p>

          </section>

          <section>

            <h2 className="text-2xl font-bold">
              7. Third-Party Links
            </h2>

            <p className="mt-4 leading-8 text-gray-400">
              Our website may contain links to third-party websites. We are
              not responsible for the content, privacy practices or services
              provided by those external websites.
            </p>

          </section>

          <section>

            <h2 className="text-2xl font-bold">
              8. Changes to These Terms
            </h2>

            <p className="mt-4 leading-8 text-gray-400">
              We may update these Terms and Conditions at any time. Updated
              versions will be posted on this page with the revised effective
              date.
            </p>

          </section>

          <section>

            <h2 className="text-2xl font-bold">
              9. Contact Information
            </h2>

            <p className="mt-4 leading-8 text-gray-400">
              If you have any questions regarding these Terms and Conditions,
              please contact us.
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