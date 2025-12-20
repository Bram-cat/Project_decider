import { NextResponse } from "next/server";
import { generateProjectIdeas } from "@/lib/gemini";
import { formatAnalysisForAI, type GitHubAnalysis } from "@/lib/github";

export const runtime = "nodejs";
export const maxDuration = 60;

export async function POST(request: Request) {
  try {
    // Check for API key
    const apiKey = process.env.GOOGLE_GEMINI_API_KEY;
    if (!apiKey) {
      console.error("GOOGLE_GEMINI_API_KEY is not configured");
      return NextResponse.json(
        { error: "API key not configured. Please add GOOGLE_GEMINI_API_KEY to environment variables." },
        { status: 500 }
      );
    }

    // Log that we have the key (not the key itself)
    console.log("API Key configured:", apiKey.substring(0, 10) + "...");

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

    console.log("Generating ideas for technologies:", technologies);

    const githubData = analysis ? formatAnalysisForAI(analysis) : undefined;

    const ideas = await generateProjectIdeas(
      technologies,
      githubUsername,
      githubData
    );

    console.log("Successfully generated", ideas.length, "ideas");

    return NextResponse.json({ ideas });
  } catch (error) {
    console.error("Ideas generation error:", error);
    const errorMessage = error instanceof Error ? error.message : "Unknown error";
    const errorStack = error instanceof Error ? error.stack : "";
    console.error("Error stack:", errorStack);
    return NextResponse.json(
      { error: `Failed to generate project ideas: ${errorMessage}` },
      { status: 500 }
    );
  }
}
