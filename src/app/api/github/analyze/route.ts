import { NextResponse } from "next/server";
import { analyzeGitHubProfile } from "@/lib/github";

export async function POST(request: Request) {
  try {
    const { username } = await request.json();

    if (!username) {
      return NextResponse.json(
        { error: "Username is required" },
        { status: 400 }
      );
    }

    const analysis = await analyzeGitHubProfile(username);

    return NextResponse.json(analysis);
  } catch (error) {
    console.error("GitHub analysis error:", error);
    return NextResponse.json(
      { error: "Failed to analyze GitHub profile" },
      { status: 500 }
    );
  }
}
