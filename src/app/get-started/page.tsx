"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useRouter } from "next/navigation";
import { Navbar } from "@/components/layout/navbar";
import { TechSelector } from "@/components/tech-selector";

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
        const data = await response.json();
        throw new Error(data.error || "Failed to generate ideas");
      }

      const data = await response.json();

      sessionStorage.setItem("devlaunch_ideas", JSON.stringify(data.ideas));
      sessionStorage.setItem("devlaunch_technologies", JSON.stringify(selectedTech));

      router.push("/results");
    } catch (err) {
      setError(err instanceof Error ? err.message : "Something went wrong");
    } finally {
      setIsGenerating(false);
    }
  };

  return (
    <div className="min-h-screen bg-black relative">
      {/* Background elements */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden">
        <GradientOrb className="w-[300px] h-[300px] md:w-[600px] md:h-[600px] bg-purple-500/30 -top-16 md:-top-32 -right-16 md:-right-32" />
        <GradientOrb className="w-[250px] h-[250px] md:w-[500px] md:h-[500px] bg-cyan-500/20 bottom-0 left-1/4" />
      </div>

      {/* Navbar */}
      <Navbar />

      {/* Main Content */}
      <main className="relative pt-24 md:pt-32 pb-16 md:pb-20 px-4 md:px-8">
        <div className="max-w-[1000px] mx-auto">
          {/* Header */}
          <motion.div
            className="text-center mb-8 md:mb-12"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <motion.span
              className="inline-block px-3 md:px-4 py-1.5 rounded-full bg-white/5 border border-white/10 text-white/60 text-xs md:text-sm mb-4 md:mb-6"
              style={{ fontFamily: "'BespokeSlab', serif" }}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.2 }}
            >
              Step 1 of 2
            </motion.span>
            <motion.h1
              className="text-2xl sm:text-3xl md:text-5xl text-white font-normal mb-3 md:mb-4"
              style={{ fontFamily: "'BespokeSlab', serif" }}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
            >
              Select Your{" "}
              <span className="bg-gradient-to-r from-purple-400 to-cyan-400 bg-clip-text text-transparent">
                Tech Stack
              </span>
            </motion.h1>
            <motion.p
              className="text-white/50 text-sm md:text-lg max-w-xl mx-auto px-2"
              style={{ fontFamily: "'BespokeSlab', serif" }}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
            >
              Choose the technologies you&apos;re comfortable with and we&apos;ll suggest
              monetizable SaaS ideas tailored to your skills
            </motion.p>
          </motion.div>

          {/* GitHub Username Input */}
          <motion.div
            className="mb-6 md:mb-8"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 }}
          >
            <div className="relative p-4 md:p-6 rounded-xl md:rounded-2xl bg-white/5 border border-white/10 backdrop-blur-sm overflow-hidden group hover:border-white/20 transition-colors">
              {/* Hover gradient */}
              <div className="absolute inset-0 bg-gradient-to-br from-purple-500/5 via-transparent to-cyan-500/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

              <label
                className="relative z-10 block text-white text-sm md:text-base mb-1 md:mb-2"
                style={{ fontFamily: "'BespokeSlab', serif" }}
              >
                GitHub Username
                <span className="ml-2 text-white/40 text-xs md:text-sm">(Optional)</span>
              </label>
              <p
                className="relative z-10 text-white/40 text-xs md:text-sm mb-3 md:mb-4"
                style={{ fontFamily: "'BespokeSlab', serif" }}
              >
                Add your GitHub username for personalized suggestions based on your repositories
              </p>
              <div className="relative z-10 flex flex-col sm:flex-row items-stretch sm:items-center gap-2 md:gap-3">
                <div className="flex items-center gap-2 px-3 md:px-4 py-2.5 md:py-3 rounded-xl bg-white/5 border border-white/10">
                  <svg className="w-4 h-4 md:w-5 md:h-5 text-white/40" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"/>
                  </svg>
                  <span className="text-white/40 text-sm md:text-base">github.com/</span>
                </div>
                <input
                  type="text"
                  value={githubUsername}
                  onChange={(e) => setGithubUsername(e.target.value)}
                  placeholder="username"
                  className="flex-1 bg-white/5 border border-white/10 rounded-xl px-3 md:px-4 py-2.5 md:py-3 text-white text-sm md:text-base placeholder:text-white/30 focus:outline-none focus:border-white/30 transition-colors"
                  style={{ fontFamily: "'BespokeSlab', serif" }}
                />
              </div>
            </div>
          </motion.div>

          {/* Technology Selector */}
          <motion.div
            className="mb-8 md:mb-10"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6 }}
          >
            <TechSelector
              selectedTech={selectedTech}
              onSelectionChange={setSelectedTech}
            />
          </motion.div>

          {/* Error Message */}
          <AnimatePresence>
            {error && (
              <motion.div
                className="mb-4 md:mb-6 p-3 md:p-4 rounded-xl bg-red-500/10 border border-red-500/20 text-red-400 text-center text-sm md:text-base"
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
              >
                {error}
              </motion.div>
            )}
          </AnimatePresence>

          {/* Generate Button */}
          <motion.div
            className="flex flex-col items-center px-4"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.7 }}
          >
            <motion.button
              onClick={handleGenerate}
              disabled={isGenerating || selectedTech.length === 0}
              className="w-full sm:w-auto group relative px-8 md:px-10 py-3.5 md:py-4 rounded-full bg-white text-black text-lg md:text-xl font-medium overflow-hidden disabled:opacity-50 disabled:cursor-not-allowed"
              style={{ fontFamily: "'BespokeSlab', serif" }}
              whileHover={{ scale: selectedTech.length > 0 ? 1.05 : 1 }}
              whileTap={{ scale: selectedTech.length > 0 ? 0.95 : 1 }}
            >
              {/* Animated background */}
              <motion.div
                className="absolute inset-0 bg-gradient-to-r from-purple-400 via-pink-400 to-cyan-400"
                initial={{ x: "-100%" }}
                whileHover={{ x: "0%" }}
                transition={{ duration: 0.3 }}
              />

              <span className="relative z-10 flex items-center justify-center gap-2 md:gap-3 group-hover:text-white transition-colors duration-300">
                {isGenerating ? (
                  <>
                    <motion.svg
                      className="w-5 h-5 md:w-6 md:h-6"
                      fill="none"
                      viewBox="0 0 24 24"
                      animate={{ rotate: 360 }}
                      transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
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
                    </motion.svg>
                    <span className="text-base md:text-xl">Generating...</span>
                  </>
                ) : (
                  <>
                    Generate Ideas
                    <motion.span
                      className="inline-block"
                      whileHover={{ x: 5 }}
                    >
                      →
                    </motion.span>
                  </>
                )}
              </span>
            </motion.button>

            {/* Selected Count */}
            <AnimatePresence>
              {selectedTech.length > 0 && (
                <motion.p
                  className="mt-4 md:mt-6 text-white/40 text-xs md:text-sm"
                  style={{ fontFamily: "'BespokeSlab', serif" }}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 10 }}
                >
                  {selectedTech.length} technolog{selectedTech.length === 1 ? "y" : "ies"} selected
                </motion.p>
              )}
            </AnimatePresence>
          </motion.div>
        </div>
      </main>
    </div>
  );
}
