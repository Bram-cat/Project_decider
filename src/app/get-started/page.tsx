"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { TechSelector } from "@/components/tech-selector";
import { Button } from "@/components/ui/button";

export default function GetStartedPage() {
  const router = useRouter();
  const [selectedTech, setSelectedTech] = useState<string[]>([]);
  const [githubUsername, setGithubUsername] = useState("");
  const [isGenerating, setIsGenerating] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleGenerate = async () => {
    if (selectedTech.length === 0) {
      setError("Please select at least one technology");
      return;
    }

    setIsGenerating(true);
    setError(null);

    try {
      // Generate ideas based on selected technologies
      const response = await fetch("/api/ideas/generate", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          technologies: selectedTech,
          githubUsername: githubUsername || undefined,
        }),
      });

      if (!response.ok) {
        throw new Error("Failed to generate ideas");
      }

      const data = await response.json();

      // Store ideas in sessionStorage
      sessionStorage.setItem("devlaunch_ideas", JSON.stringify(data.ideas));
      sessionStorage.setItem("devlaunch_technologies", JSON.stringify(selectedTech));

      // Navigate to results page
      router.push("/results");
    } catch (err) {
      setError(err instanceof Error ? err.message : "Something went wrong");
    } finally {
      setIsGenerating(false);
    }
  };

  return (
    <div className="min-h-screen bg-black">
      {/* Header/Navbar */}
      <header className="relative z-10 px-8 py-6">
        <div className="max-w-[1440px] mx-auto flex items-center justify-between">
          {/* Logo */}
          <Link href="/" className="flex items-center">
            <Image
              src="/Gemini_Generated_Image_luj7yluj7yluj7yl.png"
              alt="DevLaunch Logo"
              width={70}
              height={70}
              className="rounded-[30px]"
            />
          </Link>

          {/* Navigation Bar */}
          <nav className="bg-white rounded-[40px] px-6 py-3 flex items-center gap-3">
            <Link
              href="/"
              className="px-5 py-2 rounded-[90px] bg-[#515A6D] text-white text-[24px] font-normal leading-none"
              style={{ fontFamily: "'BespokeSlab', serif" }}
            >
              Home
            </Link>

            <Link
              href="/about"
              className="px-5 py-2 rounded-[90px] bg-[#515A6D] text-white text-[24px] font-normal leading-none"
              style={{ fontFamily: "'BespokeSlab', serif" }}
            >
              About
            </Link>

            <Link
              href="/get-started"
              className="px-5 py-2 rounded-[90px] text-white text-[24px] font-normal leading-none"
              style={{
                background: "linear-gradient(0deg, rgba(150, 150, 150, 0.2), rgba(150, 150, 150, 0.2)), #515A6D",
                fontFamily: "'BespokeSlab', serif",
              }}
            >
              Products
            </Link>
          </nav>

          {/* User Avatar Placeholder */}
          <div className="w-[70px] h-[70px] rounded-full bg-[#D9D9D9] flex items-center justify-center overflow-hidden">
            <svg
              className="w-10 h-10 text-gray-600"
              fill="currentColor"
              viewBox="0 0 24 24"
            >
              <path d="M12 12c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm0 2c-2.67 0-8 1.34-8 4v2h16v-2c0-2.66-5.33-4-8-4z" />
            </svg>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-[1200px] mx-auto px-8 py-8">
        {/* Title Section */}
        <div className="text-center mb-10">
          <h1
            className="text-[48px] text-white font-normal mb-4"
            style={{ fontFamily: "'BespokeSlab', serif" }}
          >
            Select Your Tech Stack
          </h1>
          <p className="text-[#B8BBC0] text-[20px]" style={{ fontFamily: "'BespokeSlab', serif" }}>
            Choose the technologies you're comfortable with and we'll suggest
            monetizable SaaS ideas tailored to your skills
          </p>
        </div>

        {/* GitHub Username Input (Optional) */}
        <div className="mb-8">
          <div className="bg-[#313337] border border-[#474A50] rounded-[20px] p-6">
            <label
              className="block text-[#B8BBC0] text-[18px] mb-3"
              style={{ fontFamily: "'BespokeSlab', serif" }}
            >
              GitHub Username (Optional)
            </label>
            <p className="text-[#727780] text-[14px] mb-4" style={{ fontFamily: "'BespokeSlab', serif" }}>
              Add your GitHub username for personalized suggestions based on your repositories
            </p>
            <input
              type="text"
              value={githubUsername}
              onChange={(e) => setGithubUsername(e.target.value)}
              placeholder="e.g., octocat"
              className="w-full bg-[#1B1C1E] border border-[#474A50] rounded-[10px] px-4 py-3 text-white text-[16px] placeholder:text-[#727780] focus:outline-none focus:border-[#727780]"
              style={{ fontFamily: "'BespokeSlab', serif" }}
            />
          </div>
        </div>

        {/* Technology Selector */}
        <div className="mb-10">
          <TechSelector
            selectedTech={selectedTech}
            onSelectionChange={setSelectedTech}
          />
        </div>

        {/* Error Message */}
        {error && (
          <div className="mb-6 p-4 bg-red-900/50 border border-red-500 rounded-[10px] text-red-300 text-center">
            {error}
          </div>
        )}

        {/* Generate Button */}
        <div className="flex justify-center">
          <button
            onClick={handleGenerate}
            disabled={isGenerating || selectedTech.length === 0}
            className="bg-[#D9D9D9] rounded-[60px] px-12 py-4 text-black text-[32px] font-normal leading-none hover:bg-white transition-colors cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-4"
            style={{ fontFamily: "'BespokeSlab', serif" }}
          >
            {isGenerating ? (
              <>
                <svg
                  className="animate-spin w-8 h-8"
                  fill="none"
                  viewBox="0 0 24 24"
                >
                  <circle
                    className="opacity-25"
                    cx="12"
                    cy="12"
                    r="10"
                    stroke="currentColor"
                    strokeWidth="4"
                  />
                  <path
                    className="opacity-75"
                    fill="currentColor"
                    d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                  />
                </svg>
                Generating Ideas...
              </>
            ) : (
              <>
                Generate Ideas
                <svg
                  className="w-8 h-8"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M13 7l5 5m0 0l-5 5m5-5H6"
                  />
                </svg>
              </>
            )}
          </button>
        </div>

        {/* Selected Count */}
        {selectedTech.length > 0 && (
          <p
            className="text-center text-[#727780] mt-6 text-[16px]"
            style={{ fontFamily: "'BespokeSlab', serif" }}
          >
            {selectedTech.length} technolog{selectedTech.length === 1 ? "y" : "ies"} selected
          </p>
        )}
      </main>
    </div>
  );
}
