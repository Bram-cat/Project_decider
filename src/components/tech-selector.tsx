"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  TECHNOLOGIES,
  CATEGORY_LABELS,
  getTechnologiesByCategory,
  type TechCategory,
} from "@/lib/technologies";

interface TechSelectorProps {
  selectedTech: string[];
  onSelectionChange: (selected: string[]) => void;
}

// Category icons mapping
const categoryIcons: Record<TechCategory, React.ReactNode> = {
  "languages": (
    <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4" />
    </svg>
  ),
  "frontend-frameworks": (
    <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
    </svg>
  ),
  "frontend-styling": (
    <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M7 21a4 4 0 01-4-4V5a2 2 0 012-2h4a2 2 0 012 2v12a4 4 0 01-4 4zm0 0h12a2 2 0 002-2v-4a2 2 0 00-2-2h-2.343M11 7.343l1.657-1.657a2 2 0 012.828 0l2.829 2.829a2 2 0 010 2.828l-8.486 8.485M7 17h.01" />
    </svg>
  ),
  "backend-frameworks": (
    <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M5 12h14M5 12a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v4a2 2 0 01-2 2M5 12a2 2 0 00-2 2v4a2 2 0 002 2h14a2 2 0 002-2v-4a2 2 0 00-2-2m-2-4h.01M17 16h.01" />
    </svg>
  ),
  "backend-runtime": (
    <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M13 10V3L4 14h7v7l9-11h-7z" />
    </svg>
  ),
  "database": (
    <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4 7v10c0 2.21 3.582 4 8 4s8-1.79 8-4V7M4 7c0 2.21 3.582 4 8 4s8-1.79 8-4M4 7c0-2.21 3.582-4 8-4s8 1.79 8 4m0 5c0 2.21-3.582 4-8 4s-8-1.79-8-4" />
    </svg>
  ),
  "database-tools": (
    <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M19.428 15.428a2 2 0 00-1.022-.547l-2.387-.477a6 6 0 00-3.86.517l-.318.158a6 6 0 01-3.86.517L6.05 15.21a2 2 0 00-1.806.547M8 4h8l-1 1v5.172a2 2 0 00.586 1.414l5 5c1.26 1.26.367 3.414-1.415 3.414H4.828c-1.782 0-2.674-2.154-1.414-3.414l5-5A2 2 0 009 10.172V5L8 4z" />
    </svg>
  ),
  "mobile-native": (
    <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 18h.01M8 21h8a2 2 0 002-2V5a2 2 0 00-2-2H8a2 2 0 00-2 2v14a2 2 0 002 2z" />
    </svg>
  ),
  "mobile-cross-platform": (
    <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
    </svg>
  ),
  "cloud-hosting": (
    <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 15a4 4 0 004 4h9a5 5 0 10-.1-9.999 5.002 5.002 0 10-9.78 2.096A4.001 4.001 0 003 15z" />
    </svg>
  ),
  "devops": (
    <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
    </svg>
  ),
  "ai-ml": (
    <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
    </svg>
  ),
  "authentication": (
    <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M15 7a2 2 0 012 2m4 0a6 6 0 01-7.743 5.743L11 17H9v2H7v2H4a1 1 0 01-1-1v-2.586a1 1 0 01.293-.707l5.964-5.964A6 6 0 1121 9z" />
    </svg>
  ),
  "payments": (
    <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 10h18M7 15h1m4 0h1m-7 4h12a3 3 0 003-3V8a3 3 0 00-3-3H6a3 3 0 00-3 3v8a3 3 0 003 3z" />
    </svg>
  ),
  "apis-services": (
    <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M8 9l3 3-3 3m5 0h3M5 20h14a2 2 0 002-2V6a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
    </svg>
  ),
};

// Category colors
const categoryColors: Record<TechCategory, string> = {
  "languages": "purple",
  "frontend-frameworks": "blue",
  "frontend-styling": "pink",
  "backend-frameworks": "green",
  "backend-runtime": "yellow",
  "database": "cyan",
  "database-tools": "teal",
  "mobile-native": "orange",
  "mobile-cross-platform": "red",
  "cloud-hosting": "indigo",
  "devops": "emerald",
  "ai-ml": "violet",
  "authentication": "rose",
  "payments": "amber",
  "apis-services": "sky",
};

export function TechSelector({
  selectedTech,
  onSelectionChange,
}: TechSelectorProps) {
  const [activeCategory, setActiveCategory] = useState<TechCategory | null>("languages");
  const techByCategory = getTechnologiesByCategory();

  const toggleTech = (techId: string) => {
    if (selectedTech.includes(techId)) {
      onSelectionChange(selectedTech.filter((t) => t !== techId));
    } else {
      onSelectionChange([...selectedTech, techId]);
    }
  };

  const getTechName = (techId: string) => {
    return TECHNOLOGIES.find((t) => t.id === techId)?.name || techId;
  };

  const categories = Object.keys(techByCategory) as TechCategory[];

  return (
    <div className="space-y-4 md:space-y-6">
      {/* Selected Technologies Display */}
      <AnimatePresence>
        {selectedTech.length > 0 && (
          <motion.div
            className="p-4 md:p-5 rounded-xl md:rounded-2xl bg-gradient-to-br from-purple-500/10 via-transparent to-cyan-500/10 border border-white/10"
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
          >
            <div className="flex items-center justify-between mb-3 md:mb-4">
              <p
                className="text-white/60 text-xs md:text-sm"
                style={{ fontFamily: "'BespokeSlab', serif" }}
              >
                Selected ({selectedTech.length})
              </p>
              <button
                onClick={() => onSelectionChange([])}
                className="text-white/40 hover:text-white/60 text-xs md:text-sm transition-colors"
                style={{ fontFamily: "'BespokeSlab', serif" }}
              >
                Clear all
              </button>
            </div>
            <div className="flex flex-wrap gap-1.5 md:gap-2">
              {selectedTech.map((techId) => (
                <motion.button
                  key={techId}
                  onClick={() => toggleTech(techId)}
                  className="group flex items-center gap-1.5 md:gap-2 px-2.5 md:px-3 py-1 md:py-1.5 rounded-full bg-white/10 hover:bg-white/15 border border-white/20 text-white text-xs md:text-sm transition-all"
                  style={{ fontFamily: "'BespokeSlab', serif" }}
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.8 }}
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                >
                  {getTechName(techId)}
                  <svg
                    className="w-3 h-3 md:w-3.5 md:h-3.5 text-white/40 group-hover:text-white/60 transition-colors"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                  </svg>
                </motion.button>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Category Tabs - Horizontal Scrollable */}
      <div className="relative -mx-4 md:mx-0 px-4 md:px-0">
        <div className="flex gap-1.5 md:gap-2 overflow-x-auto pb-2 scrollbar-hide">
          {categories.map((category) => {
            const isActive = activeCategory === category;
            const count = techByCategory[category].filter((t) =>
              selectedTech.includes(t.id)
            ).length;

            return (
              <motion.button
                key={category}
                onClick={() => setActiveCategory(isActive ? null : category)}
                className={`relative flex items-center gap-1.5 md:gap-2 px-3 md:px-4 py-2 md:py-2.5 rounded-lg md:rounded-xl whitespace-nowrap transition-all ${
                  isActive
                    ? "bg-white/15 border-white/30 text-white"
                    : "bg-white/5 border-white/10 text-white/60 hover:bg-white/10 hover:text-white/80"
                } border`}
                style={{ fontFamily: "'BespokeSlab', serif" }}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
              >
                <span className={`${isActive ? "text-white" : "text-white/50"} [&>svg]:w-4 [&>svg]:h-4 md:[&>svg]:w-5 md:[&>svg]:h-5`}>
                  {categoryIcons[category]}
                </span>
                <span className="text-xs md:text-sm">{CATEGORY_LABELS[category]}</span>
                {count > 0 && (
                  <span className="ml-0.5 md:ml-1 px-1.5 py-0.5 rounded-full bg-purple-500/30 text-purple-300 text-[10px] md:text-xs">
                    {count}
                  </span>
                )}
              </motion.button>
            );
          })}
        </div>
      </div>

      {/* Technology Grid */}
      <AnimatePresence mode="wait">
        {activeCategory && (
          <motion.div
            key={activeCategory}
            className="p-4 md:p-6 rounded-xl md:rounded-2xl bg-white/5 border border-white/10"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.2 }}
          >
            <div className="flex items-center gap-2 md:gap-3 mb-4 md:mb-5">
              <div className="p-1.5 md:p-2 rounded-lg bg-white/10 [&>svg]:w-4 [&>svg]:h-4 md:[&>svg]:w-5 md:[&>svg]:h-5">
                {categoryIcons[activeCategory]}
              </div>
              <div>
                <h3
                  className="text-white text-base md:text-lg"
                  style={{ fontFamily: "'BespokeSlab', serif" }}
                >
                  {CATEGORY_LABELS[activeCategory]}
                </h3>
                <p
                  className="text-white/40 text-xs md:text-sm"
                  style={{ fontFamily: "'BespokeSlab', serif" }}
                >
                  {techByCategory[activeCategory].length} technologies
                </p>
              </div>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-2 md:gap-3">
              {techByCategory[activeCategory].map((tech, index) => {
                const isSelected = selectedTech.includes(tech.id);
                return (
                  <motion.button
                    key={tech.id}
                    onClick={() => toggleTech(tech.id)}
                    className={`relative p-2.5 md:p-3 rounded-lg md:rounded-xl text-left transition-all overflow-hidden ${
                      isSelected
                        ? "bg-gradient-to-br from-purple-500/30 to-cyan-500/30 border-purple-500/50 text-white"
                        : "bg-white/5 border-white/10 text-white/70 hover:bg-white/10 hover:text-white hover:border-white/20"
                    } border`}
                    style={{ fontFamily: "'BespokeSlab', serif" }}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.02 }}
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                  >
                    {isSelected && (
                      <motion.div
                        className="absolute top-1.5 md:top-2 right-1.5 md:right-2"
                        initial={{ scale: 0 }}
                        animate={{ scale: 1 }}
                      >
                        <svg className="w-3.5 h-3.5 md:w-4 md:h-4 text-purple-400" fill="currentColor" viewBox="0 0 20 20">
                          <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                        </svg>
                      </motion.div>
                    )}
                    <span className="text-xs md:text-sm font-medium block truncate pr-4 md:pr-5">
                      {tech.name}
                    </span>
                  </motion.button>
                );
              })}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Quick Select Hint */}
      {!activeCategory && (
        <motion.div
          className="text-center py-8 md:py-12"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
        >
          <div className="w-12 h-12 md:w-16 md:h-16 mx-auto mb-3 md:mb-4 rounded-xl md:rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center">
            <svg className="w-6 h-6 md:w-8 md:h-8 text-white/30" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
            </svg>
          </div>
          <p
            className="text-white/40 text-sm md:text-base"
            style={{ fontFamily: "'BespokeSlab', serif" }}
          >
            Select a category above to choose technologies
          </p>
        </motion.div>
      )}
    </div>
  );
}
