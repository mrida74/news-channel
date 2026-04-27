import CTA from "./components/CTA";
import Disclaimer from "./components/Disclaimer";
import Footer from "./components/Footer";
import Hero from "./components/Hero";
import { EmptyState, Incident, IncidentCard } from "./components/IncidentCard";
import MobSection from "./components/MobSection";
import Navbar from "./components/Navbar";
import Stats from "./components/Stats";
import { connectToDatabase } from "@/lib/mongodb";
import Submission from "@/lib/models/submission";

type SubmissionLean = {
  _id: { toString: () => string };
  title: string;
  description: string;
  date: Date;
  location: string;
  source: string;
  status: "approved" | "pending" | "rejected";
};

function toIncident(item: SubmissionLean): Incident {
  return {
    id: item._id.toString(),
    title: item.title,
    description: item.description,
    date: new Date(item.date).toLocaleDateString("en-US", {
      day: "2-digit",
      month: "short",
      year: "numeric",
    }),
    location: item.location,
    source: item.source,
    status: item.status,
  };
}

export default async function Home() {
  await connectToDatabase();

  const [latestRaw, mobRaw, totalReports, verifiedReports, pendingReports, mobCount] =
    await Promise.all([
      Submission.find({ status: "approved" }).sort({ date: -1 }).limit(5).lean(),
      Submission.find({ status: "approved", category: "Mob Incident" })
        .sort({ date: -1 })
        .limit(4)
        .lean(),
      Submission.countDocuments(),
      Submission.countDocuments({ status: "approved" }),
      Submission.countDocuments({ status: "pending" }),
      Submission.countDocuments({ status: "approved", category: "Mob Incident" }),
    ]);

  const latestIncidents = (latestRaw as SubmissionLean[]).map(toIncident);
  const mobIncidents = (mobRaw as SubmissionLean[]).map(toIncident);

  const stats = [
    { label: "Total Reports", value: totalReports.toString(), tone: "default" as const },
    {
      label: "Verified Incidents",
      value: verifiedReports.toString(),
      tone: "success" as const,
    },
    { label: "Pending Reviews", value: pendingReports.toString(), tone: "warning" as const },
    { label: "Mob Incidents", value: mobCount.toString(), tone: "danger" as const },
  ];

  const isLatestLoading = false;
  const hasLatest = latestIncidents.length > 0;
  const lastUpdated = new Date().toLocaleString("en-US", {
    month: "long",
    day: "2-digit",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
    timeZoneName: "short",
  });

  return (
    <div className="min-h-screen bg-[#F8FAFC] text-[#0F172A]">
      <Navbar />
      <Hero lastUpdated={lastUpdated} />
      <Disclaimer />
      <Stats stats={stats} />

      <section id="incidents" className="py-16">
        <div className="mx-auto w-full max-w-300 px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
            <h2 className="text-2xl font-bold text-[#0F172A]">Latest Incidents</h2>
            <p className="text-sm text-slate-500">Only approved incidents are shown publicly.</p>
          </div>

          {isLatestLoading ? (
            <div className="mt-6 grid gap-4 md:grid-cols-2 xl:grid-cols-3">
              {Array.from({ length: 3 }).map((_, idx) => (
                <div
                  key={`skeleton-${idx}`}
                  className="animate-pulse rounded-xl border border-[#E2E8F0] bg-white p-5 shadow-sm"
                >
                  <div className="h-5 w-32 rounded-full bg-slate-200" />
                  <div className="mt-4 h-6 w-4/5 rounded bg-slate-200" />
                  <div className="mt-3 h-4 w-1/2 rounded bg-slate-200" />
                  <div className="mt-3 h-4 w-full rounded bg-slate-200" />
                  <div className="mt-2 h-4 w-11/12 rounded bg-slate-200" />
                  <div className="mt-4 h-4 w-24 rounded bg-slate-200" />
                </div>
              ))}
            </div>
          ) : !hasLatest ? (
            <div className="mt-6">
              <EmptyState message="No approved incidents are available right now." />
            </div>
          ) : (
            <div className="mt-6 grid gap-4 md:grid-cols-2 xl:grid-cols-3">
              {latestIncidents.map((incident) => (
                <IncidentCard key={incident.id} incident={incident} />
              ))}
            </div>
          )}
        </div>
      </section>

      <MobSection incidents={mobIncidents} />
      <CTA />
      <Footer />
    </div>
  );
}
