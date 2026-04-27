import { getServerSession } from "next-auth";
import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { authOptions } from "@/lib/auth";
import { connectToDatabase } from "@/lib/mongodb";
import Submission from "@/lib/models/submission";

const rejectSchema = z.object({
  id: z.string().min(1),
});

export async function DELETE(request: NextRequest) {
  const session = await getServerSession(authOptions);
  if (session?.user?.role !== "admin") {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const body = await request.json();
    const parsed = rejectSchema.safeParse(body);

    if (!parsed.success) {
      return NextResponse.json({ error: "Invalid payload" }, { status: 400 });
    }

    await connectToDatabase();

    const updated = await Submission.findByIdAndUpdate(
      parsed.data.id,
      {
        status: "rejected",
        updatedAt: new Date(),
      },
      { new: true },
    ).lean();

    if (!updated) {
      return NextResponse.json({ error: "Submission not found" }, { status: 404 });
    }

    return NextResponse.json({ message: "Submission rejected", submission: updated });
  } catch (error) {
    console.error("Reject API error", error);
    return NextResponse.json({ error: "Failed to reject submission" }, { status: 500 });
  }
}
