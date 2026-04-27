export default function CTA() {
  return (
    <section id="cta" className="py-16">
      <div className="mx-auto w-full max-w-300 px-4 sm:px-6 lg:px-8">
        <div className="rounded-2xl bg-[#0F172A] px-6 py-14 text-center sm:px-8">
          <h2 className="text-3xl font-bold text-white">Help Build a Transparent Record</h2>
          <p className="mx-auto mt-3 max-w-2xl text-sm leading-6 text-slate-300 sm:text-base">
            Submit reliable information with source links. Every submission is reviewed before
            it appears publicly.
          </p>
          <a
            href="/submit"
            className="mt-8 inline-flex rounded-lg bg-white px-7 py-3 text-base font-semibold text-[#0F172A] transition-all duration-300 hover:scale-[1.03] hover:bg-slate-100"
          >
            Submit a Report
          </a>
        </div>
      </div>
    </section>
  );
}
