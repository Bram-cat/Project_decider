import { NextResponse } from "next/server";
import { generateProjectAssets } from "@/lib/gemini";
import type { ProjectIdea } from "@/types";

export async function POST(request: Request) {
  try {
    const { idea } = (await request.json()) as { idea: ProjectIdea };

    if (!idea) {
      return NextResponse.json(
        { error: "Project idea is required" },
        { status: 400 }
      );
    }

    const assets = await generateProjectAssets(idea);

    return NextResponse.json({ assets });
  } catch (error) {
    console.error("Assets generation error:", error);
    return NextResponse.json(
      { error: "Failed to generate project assets" },
      { status: 500 }
    );
  }
}
