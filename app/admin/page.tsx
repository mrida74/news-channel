import { redirect } from "next/navigation";
import { getServerSession } from "next-auth";
import Link from "next/link";
import AdminQueue from "@/app/components/AdminQueue";
import { authOptions } from "@/lib/auth";
import { connectToDatabase } from "@/lib/mongodb";
import Submission from "@/lib/models/submission";

async function getPendingSubmissions() {
  await connectToDatabase();

  const items = await Submission.find({ status: "pending" }).sort({ createdAt: -1 }).lean();

  return items.map((item) => ({
    id: item._id.toString(),
    title: item.title,
    description: item.description,
    date: new Date(item.date).toLocaleDateString("en-US", {
      day: "2-digit",
      month: "short",
      year: "numeric",
    }),
    location: item.location,
    category: item.category,
    people: item.people,
    source: item.source,
    status: "pending" as const,
  }));
}

export default async function AdminPage() {
  const session = await getServerSession(authOptions);

  if (!session || session.user.role !== "admin") {
    redirect("/signin?callbackUrl=/admin");
  }

  const pendingItems = await getPendingSubmissions();

  return (
    <main className="min-h-screen bg-[#F8FAFC] py-16">
      <div className="mx-auto w-full max-w-300 px-4 sm:px-6 lg:px-8">
        <div className="mb-6 flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h1 className="text-3xl font-bold text-[#0F172A]">Admin Review Dashboard</h1>
            <p className="mt-1 text-sm text-slate-600">
              Review pending submissions before public publication.
            </p>
          </div>
          <Link
            href="/api/auth/signout"
            className="inline-flex w-fit rounded-lg border border-[#E2E8F0] bg-white px-4 py-2 text-sm font-semibold text-[#0F172A]"
          >
            Sign out
          </Link>
        </div>

        <AdminQueue initialItems={pendingItems} />
      </div>
    </main>
  );
}
