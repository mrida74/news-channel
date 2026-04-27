"use client";

import { useMemo, useState } from "react";
import { EmptyState, Incident, IncidentCard, IncidentCardSkeleton } from "./IncidentCard";

type IncidentFeedProps = {
  incidents: Incident[];
  loading?: boolean;
  showCategoryFilter?: boolean;
};

export default function IncidentFeed({
  incidents,
  loading = false,
  showCategoryFilter = false,
}: IncidentFeedProps) {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState<string>("all");

  const filtered = useMemo(() => {
    const lower = query.toLowerCase().trim();

    return incidents.filter((incident) => {
      const matchesQuery =
        !lower ||
        incident.title.toLowerCase().includes(lower) ||
        incident.location.toLowerCase().includes(lower) ||
        incident.description.toLowerCase().includes(lower);

      const incidentCategory =
        (incident as Incident & { category?: string }).category || "Violence";
      const matchesCategory =
        category === "all" || incidentCategory.toLowerCase() === category.toLowerCase();

      return matchesQuery && matchesCategory;
    });
  }, [incidents, query, category]);

  return (
    <div>
      <div className="mb-5 grid gap-3 sm:grid-cols-2">
        <input
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          placeholder="Search by title, location, or description"
          className="rounded-lg border border-[#E2E8F0] bg-white px-3 py-2 text-sm text-slate-900 outline-none transition focus:border-[#0F172A] focus:ring-2 focus:ring-slate-200"
        />

        {showCategoryFilter ? (
          <select
            value={category}
            onChange={(event) => setCategory(event.target.value)}
            className="rounded-lg border border-[#E2E8F0] bg-white px-3 py-2 text-sm text-slate-900 outline-none transition focus:border-[#0F172A] focus:ring-2 focus:ring-slate-200"
          >
            <option value="all">All categories</option>
            <option value="Violence">Violence</option>
            <option value="Mob Incident">Mob Incident</option>
          </select>
        ) : null}
      </div>

      {loading ? (
        <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
          {Array.from({ length: 6 }).map((_, index) => (
            <IncidentCardSkeleton key={index} />
          ))}
        </div>
      ) : filtered.length === 0 ? (
        <EmptyState message="No incidents matched your search." />
      ) : (
        <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
          {filtered.map((incident) => (
            <IncidentCard key={incident.id} incident={incident} />
          ))}
        </div>
      )}
    </div>
  );
}
