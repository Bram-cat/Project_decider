export interface ProjectIdea {
  id: string;
  title: string;
  description: string;
  whyMonetizable: string;
  difficulty: "beginner" | "intermediate" | "advanced";
  estimatedTimeToMVP: string;
  techStack: string[];
  potentialRevenue: string;
  targetAudience: string;
  keyFeatures: string[];
}

export interface ProjectAssets {
  uiMockup: string;
  uiMockupImage?: string; // Base64 encoded image or URL from AI image generation
  readme: string;
  boilerplateCommand: string;
  fileStructure: string;
}

export type AnalysisStep =
  | "fetching"
  | "analyzing-languages"
  | "analyzing-repos"
  | "generating-ideas"
  | "complete";

export interface AnalysisProgress {
  step: AnalysisStep;
  progress: number;
  message: string;
}
