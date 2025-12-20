"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { ProjectCard, ProjectCardSkeleton } from "@/components/dashboard/project-card";
import type { ProjectIdea } from "@/types";

export default function ResultsPage() {
  const router = useRouter();
  const [ideas, setIdeas] = useState<ProjectIdea[]>([]);
  const [technologies, setTechnologies] = useState<string[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    // Load data from sessionStorage
    const storedIdeas = sessionStorage.getItem("devlaunch_ideas");
    const storedTechnologies = sessionStorage.getItem("devlaunch_technologies");

    if (storedIdeas && storedTechnologies) {
      setIdeas(JSON.parse(storedIdeas));
      setTechnologies(JSON.parse(storedTechnologies));
      setIsLoading(false);
    } else {
      // Redirect to get-started page if no data
      router.push("/get-started");
    }
  }, [router]);

  const handleNewSearch = () => {
    sessionStorage.removeItem("devlaunch_ideas");
    sessionStorage.removeItem("devlaunch_technologies");
    router.push("/get-started");
  };

  return (
    <div className="min-h-screen bg-black">
      {/* Header/Navbar */}
      <header className="relative z-10 px-8 py-6 border-b border-[#474A50]">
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
      <main className="max-w-[1400px] mx-auto px-8 py-8">
        {/* Page Header */}
        <div className="mb-10 flex items-center justify-between">
          <div>
            <h1
              className="text-[48px] text-white font-normal mb-2"
              style={{ fontFamily: "'BespokeSlab', serif" }}
            >
              Your SaaS Ideas
            </h1>
            <p
              className="text-[#727780] text-[20px]"
              style={{ fontFamily: "'BespokeSlab', serif" }}
            >
              {isLoading
                ? "Loading your personalized ideas..."
                : `${ideas.length} monetizable ideas based on your ${technologies.length} selected technologies`}
            </p>
          </div>

          <button
            onClick={handleNewSearch}
            className="bg-[#515A6D] hover:bg-[#727780] rounded-[60px] px-8 py-3 text-white text-[20px] font-normal leading-none transition-colors flex items-center gap-3"
            style={{ fontFamily: "'BespokeSlab', serif" }}
          >
            <svg
              className="w-5 h-5"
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
            New Search
          </button>
        </div>

        {/* Selected Technologies Summary */}
        {!isLoading && technologies.length > 0 && (
          <div className="mb-8 p-4 bg-[#313337] border border-[#474A50] rounded-[20px]">
            <p
              className="text-[#727780] text-[14px] mb-3"
              style={{ fontFamily: "'BespokeSlab', serif" }}
            >
              Selected Technologies
            </p>
            <div className="flex flex-wrap gap-2">
              {technologies.map((tech) => (
                <span
                  key={tech}
                  className="px-3 py-1 bg-[#474A50] text-[#B8BBC0] rounded-full text-[14px]"
                  style={{ fontFamily: "'BespokeSlab', serif" }}
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>
        )}

        {/* Project Cards Grid */}
        {isLoading ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[1, 2, 3, 4, 5, 6].map((i) => (
              <ProjectCardSkeleton key={i} />
            ))}
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {ideas.map((idea) => (
              <ProjectCard key={idea.id} idea={idea} />
            ))}
          </div>
        )}

        {/* Empty State */}
        {!isLoading && ideas.length === 0 && (
          <div className="text-center py-20">
            <svg
              className="w-20 h-20 mx-auto text-[#474A50] mb-6"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={1.5}
                d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z"
              />
            </svg>
            <h2
              className="text-[28px] text-[#B8BBC0] font-normal mb-2"
              style={{ fontFamily: "'BespokeSlab', serif" }}
            >
              No Ideas Generated
            </h2>
            <p
              className="text-[#727780] text-[18px] mb-6"
              style={{ fontFamily: "'BespokeSlab', serif" }}
            >
              Something went wrong. Please try again with different technologies.
            </p>
            <button
              onClick={handleNewSearch}
              className="bg-[#D9D9D9] rounded-[60px] px-8 py-3 text-black text-[20px] font-normal leading-none hover:bg-white transition-colors"
              style={{ fontFamily: "'BespokeSlab', serif" }}
            >
              Try Again
            </button>
          </div>
        )}
      </main>
    </div>
  );
}
