import { NextResponse } from "next/server";
import { generateProjectIdeas } from "@/lib/gemini";
import { formatAnalysisForAI, type GitHubAnalysis } from "@/lib/github";

export const runtime = "nodejs";
export const maxDuration = 60;

export async function POST(request: Request) {
  try {
    // Check for API key
    if (!process.env.GOOGLE_GEMINI_API_KEY) {
      console.error("GOOGLE_GEMINI_API_KEY is not configured");
      return NextResponse.json(
        { error: "API key not configured. Please add GOOGLE_GEMINI_API_KEY to environment variables." },
        { status: 500 }
      );
    }

    const body = await request.json();
    const { technologies, githubUsername, analysis } = body as {
      technologies: string[];
      githubUsername?: string;
      analysis?: GitHubAnalysis;
    };

    if (!technologies || technologies.length === 0) {
      return NextResponse.json(
        { error: "At least one technology is required" },
        { status: 400 }
      );
    }

    const githubData = analysis ? formatAnalysisForAI(analysis) : undefined;

    const ideas = await generateProjectIdeas(
      technologies,
      githubUsername,
      githubData
    );

    return NextResponse.json({ ideas });
  } catch (error) {
    console.error("Ideas generation error:", error);
    const errorMessage = error instanceof Error ? error.message : "Unknown error";
    return NextResponse.json(
      { error: `Failed to generate project ideas: ${errorMessage}` },
      { status: 500 }
    );
  }
}
