import { NextResponse } from "next/server";
import { generateProjectAssets, generateMockupImage } from "@/lib/gemini";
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

    // Generate assets and mockup image in parallel for better performance
    const [assets, mockupResult] = await Promise.all([
      generateProjectAssets(idea),
      generateMockupImage(idea),
    ]);

    // Combine the results
    const enrichedAssets = {
      ...assets,
      uiMockup: mockupResult.description || assets.uiMockup,
      uiMockupImage: mockupResult.imageBase64
        ? `data:image/png;base64,${mockupResult.imageBase64}`
        : undefined,
    };

    return NextResponse.json({ assets: enrichedAssets });
  } catch (error) {
    console.error("Assets generation error:", error);
    return NextResponse.json(
      { error: "Failed to generate project assets" },
      { status: 500 }
    );
  }
}
