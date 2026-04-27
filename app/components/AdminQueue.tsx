"use client";

import { useMemo, useState, useTransition } from "react";

type PendingItem = {
  id: string;
  title: string;
  description: string;
  date: string;
  location: string;
  category: "Violence" | "Mob Incident";
  people?: string | null;
  source: string;
  status: "pending";
};

type AdminQueueProps = {
  initialItems: PendingItem[];
};

export default function AdminQueue({ initialItems }: AdminQueueProps) {
  const [items, setItems] = useState(initialItems);
  const [query, setQuery] = useState("");
  const [isPending, startTransition] = useTransition();
  const [errorMessage, setErrorMessage] = useState("");

  const filteredItems = useMemo(() => {
    const lower = query.toLowerCase().trim();
    if (!lower) return items;

    return items.filter(
      (item) =>
        item.title.toLowerCase().includes(lower) ||
        item.location.toLowerCase().includes(lower) ||
        item.description.toLowerCase().includes(lower),
    );
  }, [items, query]);

  function handleApprove(item: PendingItem) {
    setErrorMessage("");
    startTransition(async () => {
      try {
        const response = await fetch("/api/admin/approve", {
          method: "PATCH",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ id: item.id }),
        });

        if (!response.ok) {
          throw new Error("Approve request failed");
        }

        setItems((previous) => previous.filter((entry) => entry.id !== item.id));
      } catch {
        setErrorMessage("Failed to approve this submission. Please try again.");
      }
    });
  }

  function handleReject(item: PendingItem) {
    setErrorMessage("");
    startTransition(async () => {
      try {
        const response = await fetch("/api/admin/reject", {
          method: "DELETE",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ id: item.id }),
        });

        if (!response.ok) {
          throw new Error("Reject request failed");
        }

        setItems((previous) => previous.filter((entry) => entry.id !== item.id));
      } catch {
        setErrorMessage("Failed to reject this submission. Please try again.");
      }
    });
  }

  return (
    <section className="rounded-xl border border-[#E2E8F0] bg-white p-6 shadow-sm sm:p-8">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <h2 className="text-xl font-bold text-[#0F172A]">Pending Submissions</h2>
        <input
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          placeholder="Search pending reports"
          className="w-full rounded-lg border border-[#E2E8F0] px-3 py-2 text-sm outline-none focus:border-[#0F172A] focus:ring-2 focus:ring-slate-200 sm:max-w-xs"
        />
      </div>

      {errorMessage ? (
        <p className="mt-4 rounded-lg border border-red-200 bg-red-50 px-3 py-2 text-sm text-red-700">
          {errorMessage}
        </p>
      ) : null}

      {filteredItems.length === 0 ? (
        <div className="mt-5 rounded-lg border border-dashed border-[#E2E8F0] bg-slate-50 p-8 text-center text-sm text-slate-600">
          No pending submissions found.
        </div>
      ) : (
        <div className="mt-5 grid gap-4">
          {filteredItems.map((item) => (
            <article key={item.id} className="rounded-lg border border-[#E2E8F0] p-4">
              <div className="flex flex-wrap items-center gap-2">
                <span className="rounded-full bg-amber-100 px-2.5 py-1 text-xs font-semibold text-amber-800">
                  Pending
                </span>
                <span className="text-xs text-slate-500">{item.date}</span>
                <span className="text-xs text-slate-500">{item.category}</span>
              </div>

              <h3 className="mt-3 text-lg font-semibold text-[#0F172A]">{item.title}</h3>
              <p className="mt-1 text-sm font-medium text-slate-700">{item.location}</p>
              <p className="mt-2 text-sm text-slate-600">{item.description}</p>

              {item.people ? <p className="mt-2 text-xs text-slate-500">People: {item.people}</p> : null}

              <div className="mt-4 flex flex-wrap items-center gap-3">
                <a
                  href={item.source}
                  target="_blank"
                  rel="noreferrer"
                  className="text-sm font-semibold text-[#DC2626]"
                >
                  Source Link
                </a>
                <button
                  type="button"
                  onClick={() => handleApprove(item)}
                  disabled={isPending}
                  className="rounded-lg bg-[#16A34A] px-4 py-2 text-sm font-semibold text-white transition hover:bg-green-700 disabled:cursor-not-allowed disabled:opacity-70"
                >
                  Approve
                </button>
                <button
                  type="button"
                  onClick={() => handleReject(item)}
                  disabled={isPending}
                  className="rounded-lg bg-[#DC2626] px-4 py-2 text-sm font-semibold text-white transition hover:bg-red-700 disabled:cursor-not-allowed disabled:opacity-70"
                >
                  Reject
                </button>
              </div>
            </article>
          ))}
        </div>
      )}
    </section>
  );
}
