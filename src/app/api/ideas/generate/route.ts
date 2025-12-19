import { NextResponse } from "next/server";
import { generateProjectIdeas } from "@/lib/gemini";
import { formatAnalysisForAI, type GitHubAnalysis } from "@/lib/github";

export async function POST(request: Request) {
  try {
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
    return NextResponse.json(
      { error: "Failed to generate project ideas" },
      { status: 500 }
    );
  }
}
