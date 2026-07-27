import {
  Wrench,
  Users,
  ShieldCheck,
  Zap,
} from "lucide-react";

const stats = [
  {
    icon: Wrench,
    number: "40+",
    title: "Online Tools",
    color: "text-cyan-400",
  },
  {
    icon: Users,
    number: "10K+",
    title: "Monthly Users",
    color: "text-green-400",
  },
  {
    icon: ShieldCheck,
    number: "100%",
    title: "Secure",
    color: "text-purple-400",
  },
  {
    icon: Zap,
    number: "Fast",
    title: "Processing",
    color: "text-yellow-400",
  },
];

export default function Stats() {
  return (
    <section className="bg-slate-950 px-6 py-20">

      <div className="mx-auto max-w-7xl">

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">

          {stats.map((item) => {
            const Icon = item.icon;

            return (
              <div
                key={item.title}
                className="rounded-3xl border border-cyan-500/20 bg-slate-900 p-8 text-center transition duration-300 hover:-translate-y-2 hover:border-cyan-400 hover:shadow-xl hover:shadow-cyan-500/10"
              >
                <Icon
                  size={48}
                  className={`mx-auto mb-5 ${item.color}`}
                />

                <h2 className="text-4xl font-extrabold text-white">
                  {item.number}
                </h2>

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