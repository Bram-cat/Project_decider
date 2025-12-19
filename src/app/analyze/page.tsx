"use client";

import { useEffect, useState } from "react";
import { useUser } from "@clerk/nextjs";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { AnalysisProgress } from "@/components/analysis/analysis-progress";
import { ProfileSummary } from "@/components/analysis/profile-summary";
import { useAnalysis } from "@/hooks/use-analysis";

export default function AnalyzePage() {
  const { user, isLoaded } = useUser();
  const router = useRouter();
  const { isAnalyzing, progress, analysis, ideas, error, startAnalysis } = useAnalysis();
  const [hasStarted, setHasStarted] = useState(false);

  // Get GitHub username from Clerk user
  const githubUsername = user?.externalAccounts?.find(
    (account) => account.provider === "github"
  )?.username;

  // Redirect to dashboard when analysis is complete
  useEffect(() => {
    if (ideas.length > 0 && !isAnalyzing) {
      // Store results in sessionStorage for dashboard
      sessionStorage.setItem("devlaunch_analysis", JSON.stringify(analysis));
      sessionStorage.setItem("devlaunch_ideas", JSON.stringify(ideas));
      router.push("/dashboard");
    }
  }, [ideas, isAnalyzing, analysis, router]);

  const handleStartAnalysis = () => {
    if (githubUsername) {
      setHasStarted(true);
      startAnalysis(githubUsername);
    }
  };

  if (!isLoaded) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900 flex items-center justify-center">
        <div className="animate-spin rounded-full h-8 w-8 border-t-2 border-b-2 border-violet-500" />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900">
      {/* Header */}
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

      {/* Main Content */}
      <main className="container mx-auto px-4 py-12">
        <div className="max-w-2xl mx-auto space-y-8">
          {/* Welcome */}
          <div className="text-center space-y-4">
            <h1 className="text-3xl font-bold text-white">
              Welcome, {user?.firstName || githubUsername || "Developer"}!
            </h1>
            <p className="text-gray-400">
              Let&apos;s analyze your GitHub profile and discover monetizable project ideas
              tailored to your skills.
            </p>
          </div>

          {!hasStarted ? (
            /* Pre-Analysis Card */
            <Card className="bg-gray-800/50 border-gray-700 backdrop-blur-xl">
              <CardHeader className="text-center">
                <CardTitle className="text-white text-xl">Ready to Discover Your Next Project?</CardTitle>
                <CardDescription className="text-gray-400">
                  We&apos;ll analyze your repositories, languages, and activity to generate
                  personalized Micro-SaaS ideas.
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                {/* What We'll Analyze */}
                <div className="grid grid-cols-2 gap-4">
                  <FeatureItem
                    icon={
                      <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4" />
                      </svg>
                    }
                    title="Tech Stack"
                    description="Your top programming languages"
                  />
                  <FeatureItem
                    icon={
                      <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 7v10a2 2 0 002 2h14a2 2 0 002-2V9a2 2 0 00-2-2h-6l-2-2H5a2 2 0 00-2 2z" />
                      </svg>
                    }
                    title="Projects"
                    description="Your repository portfolio"
                  />
                  <FeatureItem
                    icon={
                      <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
                      </svg>
                    }
                    title="Activity"
                    description="Recent contributions"
                  />
                  <FeatureItem
                    icon={
                      <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 7h.01M7 3h5c.512 0 1.024.195 1.414.586l7 7a2 2 0 010 2.828l-7 7a2 2 0 01-2.828 0l-7-7A1.994 1.994 0 013 12V7a4 4 0 014-4z" />
                      </svg>
                    }
                    title="Interests"
                    description="Topics and starred repos"
                  />
                </div>

                {githubUsername ? (
                  <div className="space-y-4">
                    <div className="flex items-center justify-center gap-2 text-gray-400">
                      <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                        <path fillRule="evenodd" d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" clipRule="evenodd" />
                      </svg>
                      <span>Analyzing as <strong className="text-white">@{githubUsername}</strong></span>
                    </div>
                    <Button
                      onClick={handleStartAnalysis}
                      size="lg"
                      className="w-full bg-gradient-to-r from-violet-600 to-indigo-600 hover:from-violet-500 hover:to-indigo-500 text-lg py-6"
                    >
                      <svg className="w-5 h-5 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                      </svg>
                      Start Analysis
                    </Button>
                  </div>
                ) : (
                  <div className="text-center p-4 bg-red-500/10 border border-red-500/30 rounded-lg">
                    <p className="text-red-400">
                      Please sign in with your GitHub account to analyze your profile.
                    </p>
                  </div>
                )}
              </CardContent>
            </Card>
          ) : (
            /* During Analysis */
            <div className="space-y-6">
              <AnalysisProgress progress={progress} />
              <ProfileSummary analysis={analysis} isLoading={isAnalyzing && !analysis} />

              {error && (
                <Card className="bg-red-500/10 border-red-500/30">
                  <CardContent className="pt-6">
                    <div className="flex items-center gap-3 text-red-400">
                      <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                      </svg>
                      <p>{error}</p>
                    </div>
                  </CardContent>
                </Card>
              )}
            </div>
          )}
        </div>
      </main>
    </div>
  );
}

function FeatureItem({
  icon,
  title,
  description,
}: {
  icon: React.ReactNode;
  title: string;
  description: string;
}) {
  return (
    <div className="flex items-start gap-3 p-3 rounded-lg bg-gray-700/30">
      <div className="text-violet-400 mt-0.5">{icon}</div>
      <div>
        <h4 className="text-sm font-medium text-white">{title}</h4>
        <p className="text-xs text-gray-500">{description}</p>
      </div>
    </div>
  );
}
