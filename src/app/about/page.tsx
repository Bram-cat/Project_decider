"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { Navbar } from "@/components/layout/navbar";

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

// Feature item component
function FeatureItem({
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
      className="text-center"
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay, duration: 0.5 }}
    >
      <motion.div
        className="w-14 h-14 md:w-20 md:h-20 mx-auto mb-4 md:mb-6 rounded-xl md:rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center [&>svg]:w-7 [&>svg]:h-7 md:[&>svg]:w-10 md:[&>svg]:h-10"
        whileHover={{ scale: 1.1, rotate: 5 }}
      >
        {icon}
      </motion.div>
      <h3
        className="text-lg md:text-xl text-white font-normal mb-2 md:mb-3"
        style={{ fontFamily: "'BespokeSlab', serif" }}
      >
        {title}
      </h3>
      <p
        className="text-white/50 text-sm md:text-base leading-relaxed"
        style={{ fontFamily: "'BespokeSlab', serif" }}
      >
        {description}
      </p>
    </motion.div>
  );
}

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-black relative">
      {/* Background elements */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden">
        <GradientOrb className="w-[350px] h-[350px] md:w-[700px] md:h-[700px] bg-purple-500/30 -top-24 md:-top-48 left-1/4" />
        <GradientOrb className="w-[250px] h-[250px] md:w-[500px] md:h-[500px] bg-cyan-500/20 bottom-0 -right-16 md:-right-32" />
        <GradientOrb className="w-[200px] h-[200px] md:w-[400px] md:h-[400px] bg-pink-500/20 top-1/2 -left-16 md:-left-32" />
      </div>

      {/* Navbar */}
      <Navbar />

      {/* Main Content */}
      <main className="relative pt-24 md:pt-32 pb-16 md:pb-20 px-4 md:px-8">
        <div className="max-w-[1200px] mx-auto">
          {/* Hero Section */}
          <motion.div
            className="text-center mb-12 md:mb-24"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <motion.span
              className="inline-block px-3 md:px-4 py-1 md:py-1.5 rounded-full bg-white/5 border border-white/10 text-white/60 text-xs md:text-sm mb-4 md:mb-6"
              style={{ fontFamily: "'BespokeSlab', serif" }}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.2 }}
            >
              About Us
            </motion.span>
            <motion.h1
              className="text-3xl sm:text-4xl md:text-7xl text-white font-normal mb-4 md:mb-6"
              style={{ fontFamily: "'BespokeSlab', serif" }}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
            >
              Empowering{" "}
              <span className="bg-gradient-to-r from-purple-400 via-pink-400 to-cyan-400 bg-clip-text text-transparent">
                Developers
              </span>
            </motion.h1>
            <motion.p
              className="text-base md:text-xl lg:text-2xl text-white/50 max-w-2xl mx-auto leading-relaxed px-2"
              style={{ fontFamily: "'BespokeSlab', serif" }}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
            >
              Transform your technical skills into profitable Micro-SaaS ventures
              with AI-powered guidance.
            </motion.p>
          </motion.div>

          {/* Hero Image Section */}
          <motion.div
            className="relative mb-16 md:mb-32 rounded-2xl md:rounded-3xl overflow-hidden border border-white/10"
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <div className="relative aspect-[16/9] w-full">
              <Image
                src="/hero image.png"
                alt="SaaSpark Platform"
                fill
                className="object-cover"
                priority
              />
              {/* Gradient overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />

              {/* Text overlay */}
              <div className="absolute bottom-0 left-0 right-0 p-4 md:p-8 lg:p-12">
                <motion.h2
                  className="text-xl sm:text-2xl md:text-4xl text-white font-normal mb-2 md:mb-3"
                  style={{ fontFamily: "'BespokeSlab', serif" }}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.3 }}
                >
                  Built for Developers, by Developers
                </motion.h2>
                <motion.p
                  className="text-white/60 text-sm md:text-lg max-w-2xl"
                  style={{ fontFamily: "'BespokeSlab', serif" }}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.4 }}
                >
                  We understand the journey from code to commerce. SaaSpark helps you find the perfect product-market fit using your existing skills.
                </motion.p>
              </div>
            </div>
          </motion.div>

          {/* Mission Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-8 mb-16 md:mb-32">
            <motion.div
              className="group relative p-6 md:p-10 rounded-2xl md:rounded-3xl bg-white/5 border border-white/10 backdrop-blur-sm overflow-hidden"
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              whileHover={{ borderColor: "rgba(255,255,255,0.2)" }}
            >
              <div className="absolute inset-0 bg-gradient-to-br from-purple-500/10 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

              <motion.div
                className="relative z-10 w-12 h-12 md:w-16 md:h-16 rounded-xl md:rounded-2xl bg-purple-500/20 border border-purple-500/30 flex items-center justify-center mb-4 md:mb-6"
                whileHover={{ scale: 1.1, rotate: 5 }}
              >
                <svg className="w-6 h-6 md:w-8 md:h-8 text-purple-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M13 10V3L4 14h7v7l9-11h-7z" />
                </svg>
              </motion.div>
              <h2
                className="relative z-10 text-xl md:text-3xl text-white font-normal mb-3 md:mb-4"
                style={{ fontFamily: "'BespokeSlab', serif" }}
              >
                Our Mission
              </h2>
              <p
                className="relative z-10 text-white/50 text-sm md:text-lg leading-relaxed"
                style={{ fontFamily: "'BespokeSlab', serif" }}
              >
                We believe every developer has the potential to build something
                meaningful. SaaSpark bridges the gap between technical expertise
                and entrepreneurial vision, helping you discover SaaS opportunities
                that align perfectly with your skillset.
              </p>
            </motion.div>

            <motion.div
              className="group relative p-6 md:p-10 rounded-2xl md:rounded-3xl bg-white/5 border border-white/10 backdrop-blur-sm overflow-hidden"
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.1 }}
              whileHover={{ borderColor: "rgba(255,255,255,0.2)" }}
            >
              <div className="absolute inset-0 bg-gradient-to-br from-cyan-500/10 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

              <motion.div
                className="relative z-10 w-12 h-12 md:w-16 md:h-16 rounded-xl md:rounded-2xl bg-cyan-500/20 border border-cyan-500/30 flex items-center justify-center mb-4 md:mb-6"
                whileHover={{ scale: 1.1, rotate: 5 }}
              >
                <svg className="w-6 h-6 md:w-8 md:h-8 text-cyan-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
                </svg>
              </motion.div>
              <h2
                className="relative z-10 text-xl md:text-3xl text-white font-normal mb-3 md:mb-4"
                style={{ fontFamily: "'BespokeSlab', serif" }}
              >
                How It Works
              </h2>
              <p
                className="relative z-10 text-white/50 text-sm md:text-lg leading-relaxed"
                style={{ fontFamily: "'BespokeSlab', serif" }}
              >
                Simply select the technologies you know, and our AI analyzes market
                trends, successful SaaS products, and your technical capabilities
                to generate tailored, monetizable project ideas complete with
                implementation roadmaps.
              </p>
            </motion.div>
          </div>

          {/* Features Section */}
          <motion.div
            className="mb-16 md:mb-32"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
          >
            <motion.h2
              className="text-2xl sm:text-3xl md:text-5xl text-white font-normal text-center mb-10 md:mb-16"
              style={{ fontFamily: "'BespokeSlab', serif" }}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
            >
              What Makes Us{" "}
              <span className="bg-gradient-to-r from-purple-400 to-cyan-400 bg-clip-text text-transparent">
                Different
              </span>
            </motion.h2>

            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8 md:gap-12">
              <FeatureItem
                delay={0}
                icon={
                  <svg className="w-10 h-10 text-purple-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                }
                title="Revenue-Focused"
                description="Every idea comes with detailed monetization strategies and realistic MRR projections based on market data."
              />

              <FeatureItem
                delay={0.1}
                icon={
                  <svg className="w-10 h-10 text-cyan-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4" />
                  </svg>
                }
                title="Tech-Stack Aware"
                description="Ideas are tailored to the technologies you already know, reducing learning curve and time to launch."
              />

              <FeatureItem
                delay={0.2}
                icon={
                  <svg className="w-10 h-10 text-pink-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                  </svg>
                }
                title="Ready-to-Use Assets"
                description="Generate UI mockups, README files, and boilerplate commands to kickstart your project instantly."
              />
            </div>
          </motion.div>

          {/* CTA Section */}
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
                Ready to Launch Your SaaS?
              </motion.h2>
              <motion.p
                className="text-base md:text-xl text-white/50 mb-8 md:mb-10 max-w-lg mx-auto"
                style={{ fontFamily: "'BespokeSlab', serif" }}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.3 }}
              >
                Join developers who&apos;ve discovered their next profitable
                project with SaaSpark.
              </motion.p>
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.4 }}
              >
                <Link href="/get-started">
                  <motion.button
                    className="w-full sm:w-auto group relative px-8 md:px-10 py-4 md:py-5 rounded-full bg-white text-black text-lg md:text-xl font-medium overflow-hidden"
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
                      Get Started
                    </span>
                  </motion.button>
                </Link>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </main>

      {/* Footer */}
      <footer className="relative border-t border-white/10 py-8 md:py-12 px-4 md:px-8">
        <div className="max-w-[1200px] mx-auto flex flex-col md:flex-row items-center justify-between gap-4 md:gap-6">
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
