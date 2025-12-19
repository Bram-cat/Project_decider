"use client";

import { useEffect, useState } from "react";
import { useUser, UserButton } from "@clerk/nextjs";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { ProfileSummary } from "@/components/analysis/profile-summary";
import { ProjectCard, ProjectCardSkeleton } from "@/components/dashboard/project-card";
import type { GitHubAnalysis } from "@/lib/github";
import type { ProjectIdea } from "@/types";

export default function DashboardPage() {
  const { user, isLoaded } = useUser();
  const router = useRouter();
  const [analysis, setAnalysis] = useState<GitHubAnalysis | null>(null);
  const [ideas, setIdeas] = useState<ProjectIdea[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    // Load data from sessionStorage
    const storedAnalysis = sessionStorage.getItem("devlaunch_analysis");
    const storedIdeas = sessionStorage.getItem("devlaunch_ideas");

    if (storedAnalysis && storedIdeas) {
      setAnalysis(JSON.parse(storedAnalysis));
      setIdeas(JSON.parse(storedIdeas));
      setIsLoading(false);
    } else {
      // Redirect to analyze page if no data
      router.push("/analyze");
    }
  }, [router]);

  const handleNewAnalysis = () => {
    sessionStorage.removeItem("devlaunch_analysis");
    sessionStorage.removeItem("devlaunch_ideas");
    router.push("/analyze");
  };

  if (!isLoaded || isLoading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900">
        <header className="border-b border-gray-800">
          <div className="container mx-auto px-4 py-4 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-violet-600 to-indigo-600 flex items-center justify-center">
                <svg className="w-5 h-5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                </svg>
              </div>
              <span className="text-xl font-bold text-white">DevLaunch</span>
            </div>
          </div>
        </header>
        <main className="container mx-auto px-4 py-12">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            <div className="lg:col-span-1">
              <div className="h-96 bg-gray-800/50 rounded-xl animate-pulse" />
            </div>
            <div className="lg:col-span-2">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {[1, 2, 3, 4].map((i) => (
                  <ProjectCardSkeleton key={i} />
                ))}
              </div>
            </div>
          </div>
        </main>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900">
      {/* Header */}
      <header className="border-b border-gray-800 sticky top-0 bg-gray-900/80 backdrop-blur-xl z-40">
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-violet-600 to-indigo-600 flex items-center justify-center">
              <svg className="w-5 h-5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
              </svg>
            </div>
            <span className="text-xl font-bold text-white">DevLaunch</span>
          </div>

          <div className="flex items-center gap-4">
            <Button
              variant="outline"
              onClick={handleNewAnalysis}
              className="text-gray-400 border-gray-700 hover:bg-gray-800 hover:text-white"
            >
              <svg className="w-4 h-4 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
              </svg>
              New Analysis
            </Button>
            <UserButton
              appearance={{
                elements: {
                  avatarBox: "w-10 h-10",
                },
              }}
            />
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="container mx-auto px-4 py-8">
        {/* Page Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-white mb-2">Your Project Ideas</h1>
          <p className="text-gray-400">
            Based on your GitHub profile, here are {ideas.length} monetizable Micro-SaaS ideas
            tailored to your skills.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Sidebar - Profile Summary */}
          <div className="lg:col-span-1">
            <div className="sticky top-24">
              <ProfileSummary analysis={analysis} />
            </div>
          </div>

          {/* Main Content - Project Cards */}
          <div className="lg:col-span-2">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {ideas.map((idea) => (
                <ProjectCard key={idea.id} idea={idea} />
              ))}
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
