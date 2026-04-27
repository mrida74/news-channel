import { EmptyState, Incident, IncidentCard, IncidentCardSkeleton } from "./IncidentCard";

type MobSectionProps = {
  incidents: Incident[];
  isLoading?: boolean;
};

export default function MobSection({ incidents, isLoading = false }: MobSectionProps) {
  return (
    <section id="mob-incidents" className="py-16">
      <div className="mx-auto w-full max-w-300 px-4 sm:px-6 lg:px-8">
        <div className="rounded-2xl border border-red-200 bg-red-50/40 p-6 sm:p-8">
          <h2 className="text-2xl font-bold text-[#0F172A]">Mob-related Incidents</h2>
          <p className="mt-2 text-sm text-slate-600">
            Cases categorized as crowd or mob violence, presented with source transparency.
          </p>

          {isLoading ? (
            <div className="mt-6 grid gap-4 md:grid-cols-2">
              <IncidentCardSkeleton />
              <IncidentCardSkeleton />
            </div>
          ) : incidents.length === 0 ? (
            <div className="mt-6">
              <EmptyState message="No mob-related incidents are currently published." />
            </div>
          ) : (
            <div className="mt-6 grid gap-4 md:grid-cols-2">
              {incidents.map((incident) => (
                <IncidentCard key={incident.id} incident={incident} />
              ))}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
