"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import Link from "next/link";
import { Navbar } from "@/components/layout/navbar";

// Floating particles component
function FloatingParticles() {
  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      {[...Array(20)].map((_, i) => (
        <motion.div
          key={i}
          className="absolute w-1 h-1 rounded-full bg-white/20"
          initial={{
            x: Math.random() * (typeof window !== "undefined" ? window.innerWidth : 1440),
            y: Math.random() * (typeof window !== "undefined" ? window.innerHeight : 900),
          }}
          animate={{
            y: [null, Math.random() * -500 - 100],
            opacity: [0, 1, 0],
          }}
          transition={{
            duration: Math.random() * 10 + 10,
            repeat: Infinity,
            repeatType: "loop",
            ease: "linear",
            delay: Math.random() * 5,
          }}
        />
      ))}
    </div>
  );
}

// Animated gradient orb
function GradientOrb({ className }: { className?: string }) {
  return (
    <motion.div
      className={`absolute rounded-full blur-3xl opacity-30 ${className}`}
      animate={{
        scale: [1, 1.2, 1],
        opacity: [0.2, 0.3, 0.2],
      }}
      transition={{
        duration: 8,
        repeat: Infinity,
        ease: "easeInOut",
      }}
    />
  );
}

// Text reveal animation component
function AnimatedText({ text, className, delay = 0 }: { text: string; className?: string; delay?: number }) {
  const words = text.split(" ");

  return (
    <motion.div className={className}>
      {words.map((word, i) => (
        <motion.span
          key={i}
          className="inline-block mr-[0.25em]"
          initial={{ opacity: 0, y: 50, rotateX: -90 }}
          animate={{ opacity: 1, y: 0, rotateX: 0 }}
          transition={{
            duration: 0.8,
            delay: delay + i * 0.1,
            ease: [0.25, 0.46, 0.45, 0.94],
          }}
        >
          {word}
        </motion.span>
      ))}
    </motion.div>
  );
}

// Feature card component
function FeatureCard({
  icon,
  title,
  description,
  delay
}: {
  icon: React.ReactNode;
  title: string;
  description: string;
  delay: number;
}) {
  return (
    <motion.div
      className="group relative p-5 md:p-8 rounded-2xl md:rounded-3xl bg-white/5 border border-white/10 backdrop-blur-sm overflow-hidden"
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.6, delay }}
      whileHover={{ y: -5, borderColor: "rgba(255,255,255,0.2)" }}
    >
      {/* Hover gradient */}
      <motion.div
        className="absolute inset-0 bg-gradient-to-br from-white/10 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"
      />

      {/* Icon */}
      <motion.div
        className="relative z-10 w-12 h-12 md:w-14 md:h-14 rounded-xl md:rounded-2xl bg-white/10 flex items-center justify-center mb-4 md:mb-6"
        whileHover={{ scale: 1.1, rotate: 5 }}
      >
        {icon}
      </motion.div>

      {/* Content */}
      <h3
        className="relative z-10 text-lg md:text-xl text-white font-medium mb-2 md:mb-3"
        style={{ fontFamily: "'BespokeSlab', serif" }}
      >
        {title}
      </h3>
      <p
        className="relative z-10 text-white/50 text-sm md:text-base leading-relaxed"
        style={{ fontFamily: "'BespokeSlab', serif" }}
      >
        {description}
      </p>
    </motion.div>
  );
}

export default function HomePage() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"],
  });

  const heroOpacity = useTransform(scrollYProgress, [0, 0.3], [1, 0]);
  const heroScale = useTransform(scrollYProgress, [0, 0.3], [1, 0.95]);
  const heroY = useTransform(scrollYProgress, [0, 0.3], [0, -50]);

  return (
    <div ref={containerRef} className="min-h-screen bg-black relative">
      {/* Background elements */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden">
        <GradientOrb className="w-[300px] h-[300px] md:w-[600px] md:h-[600px] bg-purple-500/30 -top-16 md:-top-32 -left-16 md:-left-32" />
        <GradientOrb className="w-[400px] h-[400px] md:w-[800px] md:h-[800px] bg-blue-500/20 top-1/3 -right-32 md:-right-64" />
        <GradientOrb className="w-[250px] h-[250px] md:w-[500px] md:h-[500px] bg-cyan-500/20 bottom-0 left-1/4" />
        <FloatingParticles />
      </div>

      {/* Navbar */}
      <Navbar />

      {/* Hero Section */}
      <motion.section
        className="relative min-h-screen flex items-center justify-center pt-20 md:pt-24 px-4 md:px-8"
        style={{ opacity: heroOpacity, scale: heroScale, y: heroY }}
      >
        <div className="max-w-[1400px] mx-auto text-center">
          {/* Badge */}
          <motion.div
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 border border-white/10 mb-8"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <motion.span
              className="w-2 h-2 rounded-full bg-green-400"
              animate={{ scale: [1, 1.2, 1] }}
              transition={{ duration: 2, repeat: Infinity }}
            />
            <span
              className="text-white/60 text-sm"
              style={{ fontFamily: "'BespokeSlab', serif" }}
            >
              AI-Powered SaaS Ideas
            </span>
          </motion.div>

          {/* Main Headline */}
          <AnimatedText
            text="Turn Your Skills Into"
            className="text-3xl sm:text-4xl md:text-7xl lg:text-8xl text-white font-normal leading-tight"
            delay={0.2}
          />
          <motion.div
            className="relative inline-block"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.8 }}
          >
            <AnimatedText
              text="Revenue"
              className="text-3xl sm:text-4xl md:text-7xl lg:text-8xl font-normal leading-tight bg-gradient-to-r from-purple-400 via-pink-400 to-cyan-400 bg-clip-text text-transparent"
              delay={0.6}
            />
            {/* Underline animation */}
            <motion.div
              className="absolute -bottom-1 md:-bottom-2 left-0 right-0 h-0.5 md:h-1 bg-gradient-to-r from-purple-400 via-pink-400 to-cyan-400 rounded-full"
              initial={{ scaleX: 0 }}
              animate={{ scaleX: 1 }}
              transition={{ delay: 1.2, duration: 0.8, ease: "easeOut" }}
            />
          </motion.div>

          {/* Subtitle */}
          <motion.p
            className="mt-6 md:mt-8 text-base sm:text-lg md:text-2xl text-white/50 max-w-2xl mx-auto leading-relaxed px-4"
            style={{ fontFamily: "'BespokeSlab', serif" }}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1, duration: 0.6 }}
          >
            Select your tech stack and discover monetizable Micro-SaaS ideas
            tailored to your expertise. Powered by AI.
          </motion.p>

          {/* CTA Buttons */}
          <motion.div
            className="mt-8 md:mt-12 flex flex-col sm:flex-row items-center justify-center gap-3 md:gap-4 px-4"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.2, duration: 0.6 }}
          >
            <Link href="/get-started" className="w-full sm:w-auto">
              <motion.button
                className="w-full sm:w-auto group relative px-6 md:px-8 py-3.5 md:py-4 rounded-full bg-white text-black text-base md:text-lg font-medium overflow-hidden"
                style={{ fontFamily: "'BespokeSlab', serif" }}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                {/* Animated background */}
                <motion.div
                  className="absolute inset-0 bg-gradient-to-r from-purple-400 via-pink-400 to-cyan-400"
                  initial={{ x: "-100%" }}
                  whileHover={{ x: "0%" }}
                  transition={{ duration: 0.3 }}
                />
                <span className="relative z-10 group-hover:text-white transition-colors duration-300">
                  Start Building
                </span>
                <motion.span
                  className="relative z-10 inline-block ml-2 group-hover:text-white transition-colors duration-300"
                  whileHover={{ x: 5 }}
                >
                  →
                </motion.span>
              </motion.button>
            </Link>

            <Link href="/about" className="w-full sm:w-auto">
              <motion.button
                className="w-full sm:w-auto px-6 md:px-8 py-3.5 md:py-4 rounded-full bg-transparent border border-white/20 text-white text-base md:text-lg font-medium hover:bg-white/5 transition-colors"
                style={{ fontFamily: "'BespokeSlab', serif" }}
                whileHover={{ scale: 1.05, borderColor: "rgba(255,255,255,0.4)" }}
                whileTap={{ scale: 0.95 }}
              >
                Learn More
              </motion.button>
            </Link>
          </motion.div>

          {/* Scroll indicator */}
          <motion.div
            className="absolute bottom-8 md:bottom-12 left-1/2 -translate-x-1/2 hidden sm:block"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.5 }}
          >
            <motion.div
              className="w-6 h-10 rounded-full border-2 border-white/20 flex items-start justify-center p-2"
              animate={{ y: [0, 10, 0] }}
              transition={{ duration: 2, repeat: Infinity }}
            >
              <motion.div
                className="w-1 h-2 rounded-full bg-white/60"
                animate={{ y: [0, 8, 0] }}
                transition={{ duration: 2, repeat: Infinity }}
              />
            </motion.div>
          </motion.div>
        </div>
      </motion.section>

      {/* Features Section */}
      <section className="relative py-16 md:py-32 px-4 md:px-8">
        <div className="max-w-[1400px] mx-auto">
          {/* Section Header */}
          <motion.div
            className="text-center mb-12 md:mb-20"
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <motion.span
              className="inline-block px-4 py-1.5 rounded-full bg-white/5 border border-white/10 text-white/60 text-sm mb-4 md:mb-6"
              style={{ fontFamily: "'BespokeSlab', serif" }}
            >
              Why SaaSpark
            </motion.span>
            <h2
              className="text-2xl sm:text-3xl md:text-5xl text-white font-normal"
              style={{ fontFamily: "'BespokeSlab', serif" }}
            >
              Everything you need to{" "}
              <span className="bg-gradient-to-r from-purple-400 to-cyan-400 bg-clip-text text-transparent">
                launch
              </span>
            </h2>
          </motion.div>

          {/* Feature Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6">
            <FeatureCard
              delay={0}
              icon={
                <svg className="w-7 h-7 text-purple-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
                </svg>
              }
              title="AI-Powered Ideas"
              description="Get personalized SaaS ideas based on your exact tech stack and experience level. No more guessing."
            />
            <FeatureCard
              delay={0.1}
              icon={
                <svg className="w-7 h-7 text-cyan-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              }
              title="Revenue Focused"
              description="Every idea includes monetization strategy, MRR projections, and pricing tier suggestions."
            />
            <FeatureCard
              delay={0.2}
              icon={
                <svg className="w-7 h-7 text-pink-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M13 10V3L4 14h7v7l9-11h-7z" />
                </svg>
              }
              title="Launch Assets"
              description="Generate README files, UI mockups, and boilerplate commands to kickstart your project."
            />
            <FeatureCard
              delay={0.3}
              icon={
                <svg className="w-7 h-7 text-green-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4" />
                </svg>
              }
              title="Tech-Stack Aware"
              description="Ideas are matched to technologies you already know, minimizing learning curve."
            />
            <FeatureCard
              delay={0.4}
              icon={
                <svg className="w-7 h-7 text-yellow-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              }
              title="MVP Timeline"
              description="Realistic time estimates for building a sellable MVP as a solo developer."
            />
            <FeatureCard
              delay={0.5}
              icon={
                <svg className="w-7 h-7 text-orange-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
                </svg>
              }
              title="Target Audience"
              description="Clear B2B or B2C targeting with specific customer personas for your product."
            />
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="relative py-16 md:py-32 px-4 md:px-8">
        <div className="max-w-[900px] mx-auto">
          <motion.div
            className="relative p-8 md:p-12 lg:p-16 rounded-3xl md:rounded-[40px] bg-gradient-to-br from-white/10 via-white/5 to-transparent border border-white/10 backdrop-blur-sm overflow-hidden"
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            {/* Background gradient */}
            <div className="absolute inset-0 bg-gradient-to-br from-purple-500/10 via-transparent to-cyan-500/10 pointer-events-none" />

            <div className="relative z-10 text-center">
              <motion.h2
                className="text-2xl sm:text-3xl md:text-5xl text-white font-normal mb-4 md:mb-6"
                style={{ fontFamily: "'BespokeSlab', serif" }}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.2 }}
              >
                Ready to build your SaaS?
              </motion.h2>
              <motion.p
                className="text-base md:text-xl text-white/50 mb-8 md:mb-10 max-w-lg mx-auto"
                style={{ fontFamily: "'BespokeSlab', serif" }}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.3 }}
              >
                Join developers who&apos;ve discovered their next profitable project with SaaSpark.
              </motion.p>
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.4 }}
              >
                <Link href="/get-started">
                  <motion.button
                    className="group relative px-8 md:px-10 py-4 md:py-5 rounded-full bg-white text-black text-lg md:text-xl font-medium overflow-hidden"
                    style={{ fontFamily: "'BespokeSlab', serif" }}
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                  >
                    <motion.div
                      className="absolute inset-0 bg-gradient-to-r from-purple-400 via-pink-400 to-cyan-400"
                      initial={{ x: "-100%" }}
                      whileHover={{ x: "0%" }}
                      transition={{ duration: 0.3 }}
                    />
                    <span className="relative z-10 group-hover:text-white transition-colors duration-300">
                      Get Started Free
                    </span>
                  </motion.button>
                </Link>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Footer */}
      <footer className="relative border-t border-white/10 py-8 md:py-12 px-4 md:px-8">
        <div className="max-w-[1400px] mx-auto flex flex-col md:flex-row items-center justify-between gap-4 md:gap-6">
          <motion.p
            className="text-white/40 text-sm"
            style={{ fontFamily: "'BespokeSlab', serif" }}
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
          >
            © 2024 SaaSpark. All rights reserved.
          </motion.p>
          <motion.div
            className="flex items-center gap-2 text-white/40 text-sm"
            style={{ fontFamily: "'BespokeSlab', serif" }}
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
          >
            <span>Powered by</span>
            <span className="text-white/60">Google Gemini AI</span>
          </motion.div>
        </div>
      </footer>
    </div>
  );
}
