"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Navbar } from "@/components/layout/navbar";
import { ProjectCard, ProjectCardSkeleton } from "@/components/dashboard/project-card";
import type { ProjectIdea } from "@/types";

// Animated gradient orb
function GradientOrb({ className }: { className?: string }) {
  return (
    <motion.div
      className={`absolute rounded-full blur-3xl opacity-20 ${className}`}
      animate={{
        scale: [1, 1.2, 1],
        opacity: [0.15, 0.25, 0.15],
      }}
      transition={{
        duration: 8,
        repeat: Infinity,
        ease: "easeInOut",
      }}
    />
  );
}

export default function ResultsPage() {
  const router = useRouter();
  const [ideas, setIdeas] = useState<ProjectIdea[]>([]);
  const [technologies, setTechnologies] = useState<string[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const storedIdeas = sessionStorage.getItem("devlaunch_ideas");
    const storedTechnologies = sessionStorage.getItem("devlaunch_technologies");

    if (storedIdeas && storedTechnologies) {
      setIdeas(JSON.parse(storedIdeas));
      setTechnologies(JSON.parse(storedTechnologies));
      setIsLoading(false);
    } else {
      router.push("/get-started");
    }
  }, [router]);

  const handleNewSearch = () => {
    sessionStorage.removeItem("devlaunch_ideas");
    sessionStorage.removeItem("devlaunch_technologies");
    router.push("/get-started");
  };

  return (
    <div className="min-h-screen bg-black relative">
      {/* Background elements */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden">
        <GradientOrb className="w-[300px] h-[300px] md:w-[600px] md:h-[600px] bg-green-500/20 -top-16 md:-top-32 -left-16 md:-left-32" />
        <GradientOrb className="w-[400px] h-[400px] md:w-[800px] md:h-[800px] bg-purple-500/20 top-1/2 -right-32 md:-right-64" />
        <GradientOrb className="w-[250px] h-[250px] md:w-[500px] md:h-[500px] bg-cyan-500/20 bottom-0 left-1/3" />
      </div>

      {/* Navbar */}
      <Navbar />

      {/* Main Content */}
      <main className="relative pt-24 md:pt-32 pb-16 md:pb-20 px-4 md:px-8">
        <div className="max-w-[1400px] mx-auto">
          {/* Header */}
          <motion.div
            className="flex flex-col md:flex-row md:items-end justify-between gap-4 md:gap-6 mb-8 md:mb-12"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <div>
              <motion.span
                className="inline-block px-3 md:px-4 py-1 md:py-1.5 rounded-full bg-green-500/10 border border-green-500/20 text-green-400 text-xs md:text-sm mb-3 md:mb-4"
                style={{ fontFamily: "'BespokeSlab', serif" }}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.2 }}
              >
                {isLoading ? "Generating..." : `${ideas.length} Ideas Generated`}
              </motion.span>
              <motion.h1
                className="text-2xl sm:text-3xl md:text-5xl text-white font-normal mb-2 md:mb-3"
                style={{ fontFamily: "'BespokeSlab', serif" }}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 }}
              >
                Your{" "}
                <span className="bg-gradient-to-r from-green-400 to-cyan-400 bg-clip-text text-transparent">
                  SaaS Ideas
                </span>
              </motion.h1>
              <motion.p
                className="text-white/50 text-sm md:text-lg"
                style={{ fontFamily: "'BespokeSlab', serif" }}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4 }}
              >
                {isLoading
                  ? "Analyzing your tech stack..."
                  : `Monetizable ideas based on your ${technologies.length} selected technologies`}
              </motion.p>
            </div>

            <motion.button
              onClick={handleNewSearch}
              className="flex items-center justify-center gap-2 px-5 md:px-6 py-2.5 md:py-3 rounded-full bg-white/5 border border-white/10 text-white text-sm md:text-base hover:bg-white/10 hover:border-white/20 transition-all w-full sm:w-auto"
              style={{ fontFamily: "'BespokeSlab', serif" }}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.5 }}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
            >
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
              </svg>
              New Search
            </motion.button>
          </motion.div>

          {/* Selected Technologies */}
          <AnimatePresence>
            {!isLoading && technologies.length > 0 && (
              <motion.div
                className="mb-6 md:mb-10 p-4 md:p-5 rounded-xl md:rounded-2xl bg-white/5 border border-white/10"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ delay: 0.5 }}
              >
                <p
                  className="text-white/40 text-xs md:text-sm mb-2 md:mb-3"
                  style={{ fontFamily: "'BespokeSlab', serif" }}
                >
                  Selected Technologies
                </p>
                <div className="flex flex-wrap gap-1.5 md:gap-2">
                  {technologies.map((tech, index) => (
                    <motion.span
                      key={tech}
                      className="px-2.5 md:px-3 py-1 md:py-1.5 rounded-full bg-white/5 border border-white/10 text-white/70 text-xs md:text-sm"
                      style={{ fontFamily: "'BespokeSlab', serif" }}
                      initial={{ opacity: 0, scale: 0.8 }}
                      animate={{ opacity: 1, scale: 1 }}
                      transition={{ delay: 0.6 + index * 0.05 }}
                    >
                      {tech}
                    </motion.span>
                  ))}
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Project Cards Grid */}
          {isLoading ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6">
              {[1, 2, 3, 4, 5, 6].map((i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.1 }}
                >
                  <ProjectCardSkeleton />
                </motion.div>
              ))}
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6">
              {ideas.map((idea, index) => (
                <motion.div
                  key={idea.id}
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.1 * index, duration: 0.5 }}
                >
                  <ProjectCard idea={idea} />
                </motion.div>
              ))}
            </div>
          )}

          {/* Empty State */}
          <AnimatePresence>
            {!isLoading && ideas.length === 0 && (
              <motion.div
                className="text-center py-12 md:py-20 px-4"
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
              >
                <motion.div
                  className="w-16 h-16 md:w-24 md:h-24 mx-auto mb-6 md:mb-8 rounded-full bg-white/5 border border-white/10 flex items-center justify-center"
                  animate={{ rotate: [0, 10, -10, 0] }}
                  transition={{ duration: 2, repeat: Infinity }}
                >
                  <svg
                    className="w-8 h-8 md:w-12 md:h-12 text-white/30"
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
                </motion.div>
                <h2
                  className="text-xl md:text-2xl text-white font-normal mb-2 md:mb-3"
                  style={{ fontFamily: "'BespokeSlab', serif" }}
                >
                  No Ideas Generated
                </h2>
                <p
                  className="text-white/50 text-sm md:text-lg mb-6 md:mb-8"
                  style={{ fontFamily: "'BespokeSlab', serif" }}
                >
                  Something went wrong. Please try again with different technologies.
                </p>
                <Link href="/get-started">
                  <motion.button
                    className="w-full sm:w-auto px-6 md:px-8 py-2.5 md:py-3 rounded-full bg-white text-black text-base md:text-lg font-medium"
                    style={{ fontFamily: "'BespokeSlab', serif" }}
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                  >
                    Try Again
                  </motion.button>
                </Link>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </main>
    </div>
  );
}
