import { getServerSession } from "next-auth";
import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { authOptions } from "@/lib/auth";
import { connectToDatabase } from "@/lib/mongodb";
import Submission from "@/lib/models/submission";

const approveSchema = z.object({
  id: z.string().min(1),
  title: z.string().trim().min(5).max(160).optional(),
  description: z.string().trim().min(20).max(4000).optional(),
  location: z.string().trim().min(2).max(180).optional(),
  source: z.string().url().optional(),
  people: z.string().trim().max(400).optional(),
});

function sanitizeText(value: string) {
  return value.replace(/[<>]/g, "").replace(/\s+/g, " ").trim();
}

export async function PATCH(request: NextRequest) {
  const session = await getServerSession(authOptions);
  if (session?.user?.role !== "admin") {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const body = await request.json();
    const parsed = approveSchema.safeParse(body);

    if (!parsed.success) {
      return NextResponse.json({ error: "Invalid payload" }, { status: 400 });
    }

    await connectToDatabase();

    const updates: Record<string, unknown> = {
      status: "approved",
      updatedAt: new Date(),
    };

    if (parsed.data.title) updates.title = sanitizeText(parsed.data.title);
    if (parsed.data.description) updates.description = sanitizeText(parsed.data.description);
    if (parsed.data.location) updates.location = sanitizeText(parsed.data.location);
    if (parsed.data.source) updates.source = parsed.data.source;
    if (typeof parsed.data.people === "string") updates.people = sanitizeText(parsed.data.people);

    const updated = await Submission.findByIdAndUpdate(parsed.data.id, updates, {
      new: true,
    }).lean();

    if (!updated) {
      return NextResponse.json({ error: "Submission not found" }, { status: 404 });
    }

    return NextResponse.json({ message: "Submission approved", submission: updated });
  } catch (error) {
    console.error("Approve API error", error);
    return NextResponse.json({ error: "Failed to approve submission" }, { status: 500 });
  }
}
