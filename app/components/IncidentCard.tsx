export type IncidentStatus =
  | "Verified"
  | "Pending"
  | "Reported"
  | "approved"
  | "pending"
  | "rejected";

export type Incident = {
  id: string;
  title: string;
  location: string;
  date: string;
  description: string;
  status: IncidentStatus;
  sourceUrl?: string;
  source?: string;
  category?: string;
};

type IncidentCardProps = {
  incident: Incident;
};

const badgeStyles: Record<IncidentStatus, string> = {
  Verified: "bg-green-100 text-green-800",
  Pending: "bg-amber-100 text-amber-800",
  Reported: "bg-red-100 text-red-800",
  approved: "bg-green-100 text-green-800",
  pending: "bg-amber-100 text-amber-800",
  rejected: "bg-red-100 text-red-800",
};

const statusLabels: Record<IncidentStatus, string> = {
  Verified: "Verified",
  Pending: "Pending",
  Reported: "Reported",
  approved: "Verified",
  pending: "Pending",
  rejected: "Reported",
};

function StatusIcon({ status }: { status: IncidentStatus }) {
  if (status === "Verified" || status === "approved") {
    return (
      <svg viewBox="0 0 20 20" fill="currentColor" className="h-3.5 w-3.5" aria-hidden="true">
        <path
          fillRule="evenodd"
          d="M16.704 5.29a1 1 0 0 1 .006 1.414l-7 7a1 1 0 0 1-1.42-.006l-3-3a1 1 0 1 1 1.414-1.415l2.294 2.295 6.294-6.294a1 1 0 0 1 1.412.006Z"
          clipRule="evenodd"
        />
      </svg>
    );
  }

  if (status === "Pending" || status === "pending") {
    return (
      <svg viewBox="0 0 20 20" fill="currentColor" className="h-3.5 w-3.5" aria-hidden="true">
        <path
          fillRule="evenodd"
          d="M10 2a8 8 0 1 0 0 16 8 8 0 0 0 0-16Zm1 4a1 1 0 1 0-2 0v4c0 .265.105.52.293.707l2 2a1 1 0 0 0 1.414-1.414L11 9.586V6Z"
          clipRule="evenodd"
        />
      </svg>
    );
  }

  return (
    <svg viewBox="0 0 20 20" fill="currentColor" className="h-3.5 w-3.5" aria-hidden="true">
      <path
        fillRule="evenodd"
        d="M9.114 2.246a1 1 0 0 1 1.772 0l7 13A1 1 0 0 1 17 16.75H3a1 1 0 0 1-.886-1.504l7-13ZM10 7a1 1 0 0 0-1 1v3a1 1 0 1 0 2 0V8a1 1 0 0 0-1-1Zm0 7a1.125 1.125 0 1 0 0-2.25A1.125 1.125 0 0 0 10 14Z"
        clipRule="evenodd"
      />
    </svg>
  );
}

export function IncidentCard({ incident }: IncidentCardProps) {
  const sourceLink = incident.sourceUrl || incident.source || "#";

  return (
    <article className="rounded-xl border border-[#E2E8F0] bg-white p-5 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:scale-[1.01] hover:shadow-md">
      <div className="flex flex-wrap items-center gap-2">
        <span
          className={`inline-flex items-center gap-1 rounded-full px-3 py-1 text-xs font-semibold ${badgeStyles[incident.status]}`}
        >
          <StatusIcon status={incident.status} />
          {statusLabels[incident.status]}
        </span>
        <span className="text-xs text-slate-500">{incident.date}</span>
      </div>

      <h3 className="mt-4 text-lg font-semibold text-[#0F172A]">{incident.title}</h3>
      <p className="mt-1 text-sm font-medium text-slate-700">{incident.location}</p>
      <p className="mt-3 text-sm leading-6 text-slate-600">{incident.description}</p>

      <div className="mt-4 flex items-center justify-between gap-3">
        <a href="#" className="text-sm font-semibold text-[#0F172A] transition-colors hover:text-[#1E293B]">
          Read More
        </a>
        <a
          href={sourceLink}
          target="_blank"
          rel="noreferrer"
          className="text-sm font-semibold text-[#DC2626] transition-colors hover:text-red-700"
        >
          Source Link
        </a>
      </div>
    </article>
  );
}

export function IncidentCardSkeleton() {
  return (
    <article className="animate-pulse rounded-xl border border-[#E2E8F0] bg-white p-5 shadow-sm">
      <div className="h-5 w-32 rounded-full bg-slate-200" />
      <div className="mt-4 h-6 w-4/5 rounded bg-slate-200" />
      <div className="mt-3 h-4 w-1/2 rounded bg-slate-200" />
      <div className="mt-3 h-4 w-full rounded bg-slate-200" />
      <div className="mt-2 h-4 w-11/12 rounded bg-slate-200" />
      <div className="mt-4 h-4 w-24 rounded bg-slate-200" />
    </article>
  );
}

export function EmptyState({ message }: { message: string }) {
  return (
    <div className="rounded-xl border border-dashed border-[#E2E8F0] bg-white p-8 text-center">
      <p className="text-sm text-slate-600">{message}</p>
    </div>
  );
}
