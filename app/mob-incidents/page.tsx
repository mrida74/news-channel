import IncidentFeed from "@/app/components/IncidentFeed";
import { Incident } from "@/app/components/IncidentCard";
import { connectToDatabase } from "@/lib/mongodb";
import Submission from "@/lib/models/submission";

async function getMobIncidents(): Promise<Incident[]> {
  try {
    await connectToDatabase();
    const incidents = await Submission.find({ status: "approved", category: "Mob Incident" })
      .sort({ date: -1 })
      .limit(100)
      .lean();

    return incidents.map((item) => ({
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
      category: item.category,
    }));
  } catch {
    return [];
  }
}

export default async function MobIncidentsPage() {
  const incidents = await getMobIncidents();

  return (
    <main className="min-h-screen bg-[#F8FAFC] py-16">
      <div className="mx-auto w-full max-w-300 px-4 sm:px-6 lg:px-8">
        <h1 className="text-3xl font-bold text-[#0F172A]">Mob-related Incidents</h1>
        <p className="mt-2 text-sm text-slate-600">
          Approved incidents categorized as mob violence with supporting source links.
        </p>
        <p className="mt-4 rounded-lg border border-red-200 bg-red-50 px-3 py-2 text-sm text-red-800">
          This platform contains user-submitted reports. All entries are reviewed before
          publication.
        </p>

        <div className="mt-6">
          <IncidentFeed incidents={incidents} />
        </div>
      </div>
    </main>
  );
}
