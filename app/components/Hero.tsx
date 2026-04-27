type HeroProps = {
  lastUpdated: string;
};

export default function Hero({ lastUpdated }: HeroProps) {
  return (
    <section className="relative overflow-hidden bg-linear-to-br from-[#F8FAFC] via-white to-slate-100">
      <div className="mx-auto grid w-full max-w-300 gap-10 px-4 py-16 sm:px-6 lg:grid-cols-2 lg:items-center lg:px-8">
        <div>
          <p className="mb-4 inline-flex rounded-full border border-[#E2E8F0] bg-white px-3 py-1 text-xs font-semibold uppercase tracking-wide text-slate-600">
            Moderated Public Database
          </p>
          <h1 className="max-w-xl text-4xl font-bold leading-tight text-[#0F172A] sm:text-5xl">
            Documenting Verified Reports of Violence
          </h1>
          <p className="mt-5 max-w-xl text-base leading-7 text-slate-600 sm:text-lg">
            A transparent and moderated platform to track reported incidents with verified
            sources.
          </p>

          <div className="mt-8 flex flex-wrap gap-3">
            <a
              href="#incidents"
              className="rounded-lg bg-[#0F172A] px-6 py-3 text-sm font-semibold text-white transition-all duration-300 hover:scale-[1.02] hover:bg-[#1E293B]"
            >
              View Incidents
            </a>
            <a
              href="/submit"
              className="rounded-lg border border-[#E2E8F0] bg-white px-6 py-3 text-sm font-semibold text-[#0F172A] transition-all duration-300 hover:scale-[1.02] hover:border-slate-300"
            >
              Submit Report
            </a>
          </div>

          <p className="mt-6 text-sm text-slate-500">Last updated: {lastUpdated}</p>
        </div>

        <div className="relative h-64 rounded-3xl border border-[#E2E8F0] bg-white/80 shadow-sm sm:h-80">
          <div className="absolute -left-8 top-8 h-24 w-24 rounded-full bg-[#DC2626]/10" />
          <div className="absolute right-8 top-10 h-36 w-36 rounded-full bg-[#0F172A]/10" />
          <div className="absolute bottom-6 left-10 right-10 rounded-2xl border border-[#E2E8F0] bg-[#F8FAFC] p-5">
            <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">Verification Workflow</p>
            <div className="mt-3 grid gap-2 text-sm text-slate-700">
              <p>1. Report submitted with source links</p>
              <p>2. Administrative review and validation</p>
              <p>3. Publication with visible status</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
