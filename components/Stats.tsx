import {
  Wrench,
  Users,
  ShieldCheck,
  Zap,
} from "lucide-react";

const stats = [
  {
    title: "Online Tools",
    value: "40+",
    icon: Wrench,
    color: "from-cyan-500 to-blue-500",
  },
  {
    title: "Monthly Users",
    value: "10K+",
    icon: Users,
    color: "from-green-500 to-emerald-500",
  },
  {
    title: "Secure",
    value: "100%",
    icon: ShieldCheck,
    color: "from-purple-500 to-pink-500",
  },
  {
    title: "Fast Processing",
    value: "< 3s",
    icon: Zap,
    color: "from-yellow-500 to-orange-500",
  },
];

export default function Stats() {
  return (
    <section className="bg-slate-950 px-6 py-20">
      <div className="mx-auto max-w-7xl">

        <div className="text-center">
          <h2 className="text-4xl font-bold text-white">
            ToolNexa in Numbers
          </h2>

          <p className="mt-4 text-lg text-gray-400">
            Trusted by thousands of users for fast and secure online tools.
          </p>
        </div>

        <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">

          {stats.map((item) => {
            const Icon = item.icon;

            return (
              <div
                key={item.title}
                className="rounded-3xl border border-cyan-500/20 bg-slate-900 p-8 text-center transition-all duration-300 hover:-translate-y-2 hover:border-cyan-400 hover:shadow-2xl hover:shadow-cyan-500/10"
              >
                <div
                  className={`mx-auto mb-6 inline-flex rounded-2xl bg-gradient-to-r ${item.color} p-4`}
                >
                  <Icon size={36} className="text-white" />
                </div>

                <h3 className="text-5xl font-extrabold text-white">
                  {item.value}
                </h3>

                <p className="mt-3 text-lg text-gray-400">
                  {item.title}
                </p>
              </div>
            );
          })}

        </div>

      </div>
    </section>
  );
}