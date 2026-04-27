import { NextResponse } from "next/server";
import { connectToDatabase } from "@/lib/mongodb";
import Submission from "@/lib/models/submission";

export async function GET() {
  try {
    await connectToDatabase();

    const incidents = await Submission.find({ status: "approved" })
      .sort({ date: -1 })
      .limit(100)
      .lean();

    return NextResponse.json({ incidents }, { status: 200 });
  } catch (error) {
    console.error("Incidents fetch error", error);
    return NextResponse.json({ error: "Unable to fetch incidents." }, { status: 500 });
  }
}
