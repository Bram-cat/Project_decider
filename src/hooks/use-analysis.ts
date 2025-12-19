"use client";

import { useState, useCallback } from "react";
import type { GitHubAnalysis } from "@/lib/github";
import type { ProjectIdea, AnalysisProgress } from "@/types";

interface UseAnalysisReturn {
  isAnalyzing: boolean;
  progress: AnalysisProgress;
  analysis: GitHubAnalysis | null;
  ideas: ProjectIdea[];
  error: string | null;
  startAnalysis: (username: string) => Promise<void>;
  reset: () => void;
}

const INITIAL_PROGRESS: AnalysisProgress = {
  step: "fetching",
  progress: 0,
  message: "Preparing analysis...",
};

export function useAnalysis(): UseAnalysisReturn {
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [progress, setProgress] = useState<AnalysisProgress>(INITIAL_PROGRESS);
  const [analysis, setAnalysis] = useState<GitHubAnalysis | null>(null);
  const [ideas, setIdeas] = useState<ProjectIdea[]>([]);
  const [error, setError] = useState<string | null>(null);

  const updateProgress = (
    step: AnalysisProgress["step"],
    progress: number,
    message: string
  ) => {
    setProgress({ step, progress, message });
  };

  const startAnalysis = useCallback(async (username: string) => {
    setIsAnalyzing(true);
    setError(null);
    setAnalysis(null);
    setIdeas([]);

    try {
      // Step 1: Fetch GitHub profile
      updateProgress("fetching", 10, "Fetching your GitHub profile...");

      const profileResponse = await fetch("/api/github/analyze", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ username }),
      });

      if (!profileResponse.ok) {
        throw new Error("Failed to fetch GitHub profile");
      }

      updateProgress("analyzing-languages", 30, "Analyzing your tech stack...");

      const profileData: GitHubAnalysis = await profileResponse.json();
      setAnalysis(profileData);

      // Step 2: Analyze repositories
      updateProgress(
        "analyzing-repos",
        50,
        "Examining your project portfolio..."
      );
      await new Promise((resolve) => setTimeout(resolve, 500));

      // Step 3: Generate ideas with AI
      updateProgress(
        "generating-ideas",
        70,
        "AI is crafting personalized project ideas..."
      );

      const ideasResponse = await fetch("/api/ideas/generate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ analysis: profileData }),
      });

      if (!ideasResponse.ok) {
        throw new Error("Failed to generate project ideas");
      }

      const ideasData = await ideasResponse.json();
      setIdeas(ideasData.ideas);

      updateProgress("complete", 100, "Analysis complete!");
    } catch (err) {
      setError(err instanceof Error ? err.message : "An error occurred");
    } finally {
      setIsAnalyzing(false);
    }
  }, []);

  const reset = useCallback(() => {
    setIsAnalyzing(false);
    setProgress(INITIAL_PROGRESS);
    setAnalysis(null);
    setIdeas([]);
    setError(null);
  }, []);

  return {
    isAnalyzing,
    progress,
    analysis,
    ideas,
    error,
    startAnalysis,
    reset,
  };
}
