type StatItem = {
  label: string;
  value: string;
  tone: "default" | "success" | "warning" | "danger";
};

type StatsProps = {
  stats: StatItem[];
};

const toneStyles: Record<StatItem["tone"], string> = {
  default: "bg-slate-100 text-slate-700",
  success: "bg-green-100 text-green-700",
  warning: "bg-amber-100 text-amber-700",
  danger: "bg-red-100 text-red-700",
};

function StatIcon({ tone }: { tone: StatItem["tone"] }) {
  const iconClasses: Record<StatItem["tone"], string> = {
    default: "bg-slate-100 text-slate-700",
    success: "bg-green-100 text-green-700",
    warning: "bg-amber-100 text-amber-700",
    danger: "bg-red-100 text-red-700",
  };

  return (
    <span
      className={`inline-flex h-10 w-10 items-center justify-center rounded-lg ${iconClasses[tone]}`}
      aria-hidden="true"
    >
      <svg viewBox="0 0 20 20" fill="currentColor" className="h-5 w-5">
        <path d="M3 4a1 1 0 0 1 1-1h12a1 1 0 0 1 1 1v2H3V4Zm0 4h14v8a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V8Zm4 3a1 1 0 0 0 0 2h6a1 1 0 1 0 0-2H7Z" />
      </svg>
    </span>
  );
}

export default function Stats({ stats }: StatsProps) {
  return (
    <section className="py-16">
      <div className="mx-auto w-full max-w-300 px-4 sm:px-6 lg:px-8">
        <h2 className="text-2xl font-bold text-[#0F172A]">Current Snapshot</h2>
        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {stats.map((stat) => (
            <article
              key={stat.label}
              className="rounded-xl border border-[#E2E8F0] bg-white p-6 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-md"
            >
              <StatIcon tone={stat.tone} />
              <div
                className={`mt-4 inline-flex rounded-full px-2.5 py-1 text-xs font-semibold ${toneStyles[stat.tone]}`}
              >
                {stat.label}
              </div>
              <p className="mt-4 text-3xl font-bold text-[#0F172A]">{stat.value}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
