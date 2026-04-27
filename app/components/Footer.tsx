export default function Footer() {
  return (
    <footer className="border-t border-[#E2E8F0] bg-white py-12">
      <div className="mx-auto grid w-full max-w-300 gap-8 px-4 sm:px-6 md:grid-cols-3 lg:px-8">
        <section>
          <h3 className="text-sm font-bold uppercase tracking-wide text-[#0F172A]">About</h3>
          <p className="mt-3 text-sm leading-6 text-slate-600">
            A moderated civic archive documenting reported incidents of political violence.
          </p>
        </section>
        <section>
          <h3 className="text-sm font-bold uppercase tracking-wide text-[#0F172A]">Disclaimer</h3>
          <p className="mt-3 text-sm leading-6 text-slate-600">
            Reports are user-submitted and reviewed before publication. Status may change as
            new evidence appears.
          </p>
        </section>
        <section>
          <h3 className="text-sm font-bold uppercase tracking-wide text-[#0F172A]">Contact</h3>
          <p className="mt-3 text-sm leading-6 text-slate-600">Editorial desk: contact@civicarchive.org</p>
        </section>
      </div>
      <div className="mx-auto mt-8 w-full max-w-300 border-t border-[#E2E8F0] px-4 pt-6 text-xs text-slate-500 sm:px-6 lg:px-8">
        This platform does not make legal accusations. All entries are based on reported and
        verified sources.
      </div>
    </footer>
  );
}
