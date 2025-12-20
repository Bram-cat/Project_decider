"use client";

import Image from "next/image";
import Link from "next/link";

export default function AboutPage() {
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
              className="px-5 py-2 rounded-[90px] text-white text-[24px] font-normal leading-none"
              style={{
                background: "linear-gradient(0deg, rgba(150, 150, 150, 0.2), rgba(150, 150, 150, 0.2)), #515A6D",
                fontFamily: "'BespokeSlab', serif",
              }}
            >
              About
            </Link>

            <Link
              href="/get-started"
              className="px-5 py-2 rounded-[90px] bg-[#515A6D] text-white text-[24px] font-normal leading-none"
              style={{ fontFamily: "'BespokeSlab', serif" }}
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
      <main className="max-w-[1200px] mx-auto px-8 py-16">
        {/* Hero Section */}
        <div className="text-center mb-16">
          <h1
            className="text-[64px] text-white font-normal mb-6"
            style={{ fontFamily: "'BespokeSlab', serif" }}
          >
            About DevLaunch
          </h1>
          <p
            className="text-[#B8BBC0] text-[24px] max-w-[800px] mx-auto"
            style={{ fontFamily: "'BespokeSlab', serif" }}
          >
            Empowering developers to transform their technical skills into
            profitable Micro-SaaS ventures with AI-powered guidance.
          </p>
        </div>

        {/* Mission Section */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 mb-20">
          <div className="bg-[#313337] border border-[#474A50] rounded-[30px] p-10">
            <div className="w-16 h-16 bg-[#515A6D] rounded-full flex items-center justify-center mb-6">
              <svg
                className="w-8 h-8 text-white"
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
            <h2
              className="text-[32px] text-white font-normal mb-4"
              style={{ fontFamily: "'BespokeSlab', serif" }}
            >
              Our Mission
            </h2>
            <p
              className="text-[#B8BBC0] text-[18px] leading-relaxed"
              style={{ fontFamily: "'BespokeSlab', serif" }}
            >
              We believe every developer has the potential to build something
              meaningful. DevLaunch bridges the gap between technical expertise
              and entrepreneurial vision, helping you discover SaaS opportunities
              that align perfectly with your skillset.
            </p>
          </div>

          <div className="bg-[#313337] border border-[#474A50] rounded-[30px] p-10">
            <div className="w-16 h-16 bg-[#515A6D] rounded-full flex items-center justify-center mb-6">
              <svg
                className="w-8 h-8 text-white"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z"
                />
              </svg>
            </div>
            <h2
              className="text-[32px] text-white font-normal mb-4"
              style={{ fontFamily: "'BespokeSlab', serif" }}
            >
              How It Works
            </h2>
            <p
              className="text-[#B8BBC0] text-[18px] leading-relaxed"
              style={{ fontFamily: "'BespokeSlab', serif" }}
            >
              Simply select the technologies you know, and our AI analyzes market
              trends, successful SaaS products, and your technical capabilities
              to generate tailored, monetizable project ideas complete with
              implementation roadmaps.
            </p>
          </div>
        </div>

        {/* Features Section */}
        <div className="mb-20">
          <h2
            className="text-[40px] text-white font-normal text-center mb-12"
            style={{ fontFamily: "'BespokeSlab', serif" }}
          >
            What Makes Us Different
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="w-20 h-20 bg-[#474A50] rounded-full flex items-center justify-center mx-auto mb-6">
                <svg
                  className="w-10 h-10 text-[#D9D9D9]"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
                  />
                </svg>
              </div>
              <h3
                className="text-[24px] text-white font-normal mb-3"
                style={{ fontFamily: "'BespokeSlab', serif" }}
              >
                Revenue-Focused
              </h3>
              <p
                className="text-[#727780] text-[16px]"
                style={{ fontFamily: "'BespokeSlab', serif" }}
              >
                Every idea comes with detailed monetization strategies and
                realistic MRR projections based on market data.
              </p>
            </div>

            <div className="text-center">
              <div className="w-20 h-20 bg-[#474A50] rounded-full flex items-center justify-center mx-auto mb-6">
                <svg
                  className="w-10 h-10 text-[#D9D9D9]"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4"
                  />
                </svg>
              </div>
              <h3
                className="text-[24px] text-white font-normal mb-3"
                style={{ fontFamily: "'BespokeSlab', serif" }}
              >
                Tech-Stack Aware
              </h3>
              <p
                className="text-[#727780] text-[16px]"
                style={{ fontFamily: "'BespokeSlab', serif" }}
              >
                Ideas are tailored to the technologies you already know, reducing
                learning curve and time to launch.
              </p>
            </div>

            <div className="text-center">
              <div className="w-20 h-20 bg-[#474A50] rounded-full flex items-center justify-center mx-auto mb-6">
                <svg
                  className="w-10 h-10 text-[#D9D9D9]"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z"
                  />
                </svg>
              </div>
              <h3
                className="text-[24px] text-white font-normal mb-3"
                style={{ fontFamily: "'BespokeSlab', serif" }}
              >
                Ready-to-Use Assets
              </h3>
              <p
                className="text-[#727780] text-[16px]"
                style={{ fontFamily: "'BespokeSlab', serif" }}
              >
                Generate UI mockups, README files, and boilerplate commands to
                kickstart your project instantly.
              </p>
            </div>
          </div>
        </div>

        {/* CTA Section */}
        <div className="text-center bg-[#313337] border border-[#474A50] rounded-[40px] p-16">
          <h2
            className="text-[40px] text-white font-normal mb-4"
            style={{ fontFamily: "'BespokeSlab', serif" }}
          >
            Ready to Launch Your SaaS?
          </h2>
          <p
            className="text-[#B8BBC0] text-[20px] mb-8 max-w-[600px] mx-auto"
            style={{ fontFamily: "'BespokeSlab', serif" }}
          >
            Join thousands of developers who've discovered their next profitable
            project with DevLaunch.
          </p>
          <Link
            href="/get-started"
            className="inline-block bg-[#D9D9D9] rounded-[60px] px-12 py-4 text-black text-[32px] font-normal leading-none hover:bg-white transition-colors"
            style={{ fontFamily: "'BespokeSlab', serif" }}
          >
            Get Started
          </Link>
        </div>
      </main>

      {/* Footer */}
      <footer className="border-t border-[#474A50] mt-20">
        <div className="max-w-[1200px] mx-auto px-8 py-8">
          <div className="flex items-center justify-between">
            <p
              className="text-[#727780] text-[16px]"
              style={{ fontFamily: "'BespokeSlab', serif" }}
            >
              2024 DevLaunch. All rights reserved.
            </p>
            <div className="flex items-center gap-2">
              <span
                className="text-[#727780] text-[14px]"
                style={{ fontFamily: "'BespokeSlab', serif" }}
              >
                Powered by
              </span>
              <span
                className="text-[#B8BBC0] text-[14px]"
                style={{ fontFamily: "'BespokeSlab', serif" }}
              >
                Google Gemini AI
              </span>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
