import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { connectToDatabase } from "@/lib/mongodb";
import Submission from "@/lib/models/submission";

const RATE_LIMIT_WINDOW_MS = 60_000;
const RATE_LIMIT_MAX = 5;
const requestLog = new Map<string, number[]>();

const submissionSchema = z.object({
  title: z.string().trim().min(5, "Title is too short.").max(160),
  description: z
    .string()
    .trim()
    .min(20, "Description must be at least 20 characters.")
    .max(4000),
  date: z.coerce.date(),
  location: z.string().trim().min(2, "Location is required.").max(180),
  category: z.enum(["Violence", "Mob Incident"]),
  people: z.string().trim().max(400).optional().or(z.literal("")),
  source: z.string().url("Please provide a valid source URL."),
  website: z.string().optional(),
});

function sanitizeText(value: string) {
  return value.replace(/[<>]/g, "").replace(/\s+/g, " ").trim();
}

function looksSpammy(value: string) {
  const normalized = value.toLowerCase();
  if (normalized.length < 4) {
    return false;
  }

  const repeatedCharPattern = /(.)\1{8,}/;
  return repeatedCharPattern.test(normalized);
}

function getClientIp(request: NextRequest) {
  const forwarded = request.headers.get("x-forwarded-for");
  if (forwarded) {
    return forwarded.split(",")[0]?.trim() || "unknown";
  }

  return request.headers.get("x-real-ip") || "unknown";
}

function isRateLimited(ip: string) {
  const now = Date.now();
  const history = requestLog.get(ip) ?? [];
  const recent = history.filter((time) => now - time < RATE_LIMIT_WINDOW_MS);

  if (recent.length >= RATE_LIMIT_MAX) {
    requestLog.set(ip, recent);
    return true;
  }

  recent.push(now);
  requestLog.set(ip, recent);
  return false;
}

export async function POST(request: NextRequest) {
  try {
    const ip = getClientIp(request);
    if (isRateLimited(ip)) {
      return NextResponse.json(
        {
          error: "Too many submissions. Please try again in a minute.",
        },
        { status: 429 },
      );
    }

    const body = await request.json();
    const parsed = submissionSchema.safeParse(body);

    if (!parsed.success) {
      const firstIssue = parsed.error.issues[0]?.message || "Invalid submission data.";
      return NextResponse.json({ error: firstIssue }, { status: 400 });
    }

    if (parsed.data.website && typeof parsed.data.website === "string" && parsed.data.website.trim()) {
      return NextResponse.json({ error: "Spam detected." }, { status: 400 });
    }

    const title = sanitizeText(String(parsed.data.title));
    const description = sanitizeText(String(parsed.data.description));
    const location = sanitizeText(String(parsed.data.location));
    const people = sanitizeText(String(parsed.data.people || ""));

    if (looksSpammy(title) || looksSpammy(description)) {
      return NextResponse.json({ error: "Submission looks like spam." }, { status: 400 });
    }

    await connectToDatabase();

    await Submission.create({
      title,
      description,
      date: parsed.data.date,
      location,
      category: parsed.data.category,
      people: people || null,
      source: parsed.data.source,
      // Safety invariant: never auto-publish user submissions.
      status: "pending",
    });

    return NextResponse.json(
      {
        message: "Your report has been submitted and is under review.",
      },
      { status: 201 },
    );
  } catch (error) {
    console.error("Submission API error", error);
    return NextResponse.json(
      {
        error: "Server error while submitting report.",
      },
      { status: 500 },
    );
  }
}
