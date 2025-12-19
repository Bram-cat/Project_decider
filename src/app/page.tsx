"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { TechSelector } from "@/components/tech-selector";
import { Progress } from "@/components/ui/progress";
import { ProjectCard } from "@/components/dashboard/project-card";
import type { ProjectIdea } from "@/types";
import type { GitHubAnalysis } from "@/lib/github";
import { TECHNOLOGIES } from "@/lib/technologies";

type AppStep = "select-tech" | "github-optional" | "generating" | "results";

export default function HomePage() {
  const [step, setStep] = useState<AppStep>("select-tech");
  const [selectedTech, setSelectedTech] = useState<string[]>([]);
  const [githubUsername, setGithubUsername] = useState("");
  const [progress, setProgress] = useState(0);
  const [progressMessage, setProgressMessage] = useState("");
  const [ideas, setIdeas] = useState<ProjectIdea[]>([]);
  const [error, setError] = useState<string | null>(null);

  const handleContinue = () => {
    if (selectedTech.length === 0) return;
    setStep("github-optional");
  };

  const getTechName = (techId: string) => {
    return TECHNOLOGIES.find((t) => t.id === techId)?.name || techId;
  };

  const handleGenerateIdeas = async (skipGithub: boolean = false) => {
    setStep("generating");
    setError(null);
    setProgress(10);
    setProgressMessage("Preparing your profile...");

    try {
      let githubAnalysis: GitHubAnalysis | undefined;

      // Fetch GitHub data if username provided
      if (!skipGithub && githubUsername.trim()) {
        setProgress(30);
        setProgressMessage("Analyzing your GitHub profile...");

        const githubResponse = await fetch("/api/github/analyze", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ username: githubUsername.trim() }),
        });

        if (githubResponse.ok) {
          githubAnalysis = await githubResponse.json();
        }
      }

      setProgress(60);
      setProgressMessage("AI is crafting personalized project ideas...");

      // Generate ideas - send tech names instead of IDs
      const techNames = selectedTech.map(getTechName);
      const ideasResponse = await fetch("/api/ideas/generate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          technologies: techNames,
          githubUsername: githubUsername.trim() || undefined,
          analysis: githubAnalysis,
        }),
      });

      if (!ideasResponse.ok) {
        throw new Error("Failed to generate ideas");
      }

      const { ideas: generatedIdeas } = await ideasResponse.json();
      setIdeas(generatedIdeas);

      setProgress(100);
      setProgressMessage("Complete!");

      setTimeout(() => {
        setStep("results");
      }, 500);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Something went wrong");
      setStep("select-tech");
    }
  };

  const handleReset = () => {
    setStep("select-tech");
    setSelectedTech([]);
    setGithubUsername("");
    setIdeas([]);
    setProgress(0);
    setError(null);
  };

  return (
    <div className="min-h-screen bg-[#1B1C1E] flex flex-col">
      {/* Header */}
      <header className="border-b border-[#474A50]">
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-[#727780] to-[#474A50] flex items-center justify-center">
              <svg
                className="w-5 h-5 text-[#B8BBC0]"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M13 10V3L4 14h7v7l9-11h-7z"
                />
              </svg>
            </div>
            <span className="text-xl font-bold text-[#B8BBC0]">DevLaunch</span>
          </div>

          {step === "results" && (
            <Button
              variant="outline"
              onClick={handleReset}
              className="border-[#474A50] text-[#B8BBC0] hover:bg-[#313337]"
            >
              Start Over
            </Button>
          )}
        </div>
      </header>

      {/* Main Content */}
      <main className="container mx-auto px-4 py-12 flex-1">
        {/* Step 1: Technology Selection */}
        {step === "select-tech" && (
          <div className="max-w-3xl mx-auto space-y-8">
            <div className="text-center space-y-4">
              <h1 className="text-4xl font-bold text-[#B8BBC0]">
                What&apos;s Your Stack?
              </h1>
              <p className="text-[#727780] text-lg">
                Select the technologies you know. We&apos;ll suggest project ideas
                you can actually build.
              </p>
            </div>

            {error && (
              <Card className="bg-red-500/10 border-red-500/30">
                <CardContent className="py-4">
                  <p className="text-red-400 text-center">{error}</p>
                </CardContent>
              </Card>
            )}

            <TechSelector
              selectedTech={selectedTech}
              onSelectionChange={setSelectedTech}
            />

            <div className="flex justify-center">
              <Button
                size="lg"
                onClick={handleContinue}
                disabled={selectedTech.length === 0}
                className="bg-[#727780] text-[#1B1C1E] hover:bg-[#B8BBC0] disabled:opacity-50 px-8"
              >
                Continue
                <svg
                  className="w-4 h-4 ml-2"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M9 5l7 7-7 7"
                  />
                </svg>
              </Button>
            </div>
          </div>
        )}

        {/* Step 2: Optional GitHub */}
        {step === "github-optional" && (
          <div className="max-w-xl mx-auto space-y-8">
            <div className="text-center space-y-4">
              <h1 className="text-3xl font-bold text-[#B8BBC0]">
                Got a GitHub Profile?
              </h1>
              <p className="text-[#727780]">
                Optional: Add your GitHub username for more personalized
                suggestions based on your actual projects.
              </p>
            </div>

            <Card className="bg-[#313337] border-[#474A50]">
              <CardContent className="pt-6 space-y-6">
                <div>
                  <label
                    htmlFor="github"
                    className="block text-sm font-medium text-[#B8BBC0] mb-2"
                  >
                    GitHub Username
                  </label>
                  <div className="flex gap-2">
                    <div className="flex-1 relative">
                      <span className="absolute left-3 top-1/2 -translate-y-1/2 text-[#727780]">
                        @
                      </span>
                      <input
                        id="github"
                        type="text"
                        value={githubUsername}
                        onChange={(e) => setGithubUsername(e.target.value)}
                        placeholder="username"
                        className="w-full pl-8 pr-4 py-2 bg-[#36383D] border border-[#474A50] rounded-lg text-[#B8BBC0] placeholder:text-[#727780] focus:outline-none focus:ring-2 focus:ring-[#727780]"
                      />
                    </div>
                  </div>
                </div>

                <div className="flex flex-col gap-3">
                  <Button
                    size="lg"
                    onClick={() => handleGenerateIdeas(false)}
                    className="bg-[#727780] text-[#1B1C1E] hover:bg-[#B8BBC0]"
                  >
                    <svg
                      className="w-5 h-5 mr-2"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M13 10V3L4 14h7v7l9-11h-7z"
                      />
                    </svg>
                    Generate Ideas
                  </Button>

                  <Button
                    variant="ghost"
                    onClick={() => handleGenerateIdeas(true)}
                    className="text-[#727780] hover:text-[#B8BBC0] hover:bg-[#36383D]"
                  >
                    Skip and continue without GitHub
                  </Button>
                </div>
              </CardContent>
            </Card>

            <div className="text-center">
              <Button
                variant="ghost"
                onClick={() => setStep("select-tech")}
                className="text-[#727780] hover:text-[#B8BBC0]"
              >
                <svg
                  className="w-4 h-4 mr-2"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M15 19l-7-7 7-7"
                  />
                </svg>
                Back to tech selection
              </Button>
            </div>
          </div>
        )}

        {/* Step 3: Generating */}
        {step === "generating" && (
          <div className="max-w-xl mx-auto space-y-8">
            <div className="text-center space-y-4">
              <div className="w-16 h-16 mx-auto rounded-full bg-[#313337] flex items-center justify-center animate-pulse">
                <svg
                  className="w-8 h-8 text-[#727780] animate-spin"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15"
                  />
                </svg>
              </div>
              <h2 className="text-2xl font-bold text-[#B8BBC0]">
                Generating Ideas...
              </h2>
              <p className="text-[#727780]">{progressMessage}</p>
            </div>

            <Card className="bg-[#313337] border-[#474A50]">
              <CardContent className="pt-6">
                <Progress value={progress} className="h-2 bg-[#474A50]" />
                <p className="text-center text-sm text-[#727780] mt-2">
                  {progress}%
                </p>
              </CardContent>
            </Card>
          </div>
        )}

        {/* Step 4: Results */}
        {step === "results" && (
          <div className="space-y-8">
            <div className="text-center space-y-4">
              <h1 className="text-3xl font-bold text-[#B8BBC0]">
                Your Project Ideas
              </h1>
              <p className="text-[#727780]">
                Here are {ideas.length} monetizable Micro-SaaS ideas based on
                your tech stack.
              </p>
            </div>

            {/* Selected Tech Summary */}
            <div className="flex flex-wrap justify-center gap-2">
              {selectedTech.map((techId) => (
                <span
                  key={techId}
                  className="px-3 py-1 bg-[#313337] text-[#B8BBC0] text-sm rounded-full border border-[#474A50]"
                >
                  {getTechName(techId)}
                </span>
              ))}
              {githubUsername && (
                <span className="px-3 py-1 bg-[#474A50] text-[#B8BBC0] text-sm rounded-full">
                  @{githubUsername}
                </span>
              )}
            </div>

            {/* Project Cards Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {ideas.map((idea) => (
                <ProjectCard key={idea.id} idea={idea} />
              ))}
            </div>
          </div>
        )}
      </main>

      {/* Footer */}
      <footer className="border-t border-[#474A50] py-8">
        <div className="container mx-auto px-4 text-center">
          <p className="text-sm text-[#727780]">
            Powered by Google Gemini AI
          </p>
        </div>
      </footer>
    </div>
  );
}
