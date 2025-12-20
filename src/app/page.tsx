"use client";

import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";

export default function HomePage() {
  const router = useRouter();

  const handleTryNow = () => {
    router.push("/get-started");
  };

  return (
    <div className="min-h-screen bg-black relative overflow-hidden">
      {/* Header/Navbar */}
      <header className="relative z-10 px-8 py-6">
        <div className="max-w-[1440px] mx-auto flex items-center justify-between">
          {/* Logo */}
          <div className="flex items-center">
            <Image
              src="/Gemini_Generated_Image_luj7yluj7yluj7yl.png"
              alt="DevLaunch Logo"
              width={99}
              height={99}
              className="rounded-[40px]"
            />
          </div>

          {/* Navigation Bar */}
          <nav className="bg-white rounded-[40px] px-8 py-4 flex items-center gap-4">
            {/* Home - Active State */}
            <Link
              href="/"
              className="px-6 py-3 rounded-[90px] text-white text-[32px] font-normal leading-none"
              style={{
                background: "linear-gradient(0deg, rgba(150, 150, 150, 0.2), rgba(150, 150, 150, 0.2)), #515A6D",
                fontFamily: "'BespokeSlab', serif",
              }}
            >
              Home
            </Link>

            {/* About */}
            <Link
              href="/about"
              className="px-6 py-3 rounded-[90px] bg-[#515A6D] text-white text-[32px] font-normal leading-none"
              style={{ fontFamily: "'BespokeSlab', serif" }}
            >
              About
            </Link>

            {/* Products */}
            <Link
              href="/get-started"
              className="px-6 py-3 rounded-[90px] bg-[#515A6D] text-white text-[32px] font-normal leading-none"
              style={{ fontFamily: "'BespokeSlab', serif" }}
            >
              Products
            </Link>
          </nav>

          {/* User Avatar Placeholder */}
          <div className="w-[90px] h-[90px] rounded-full bg-[#D9D9D9] flex items-center justify-center overflow-hidden">
            <svg
              className="w-12 h-12 text-gray-600"
              fill="currentColor"
              viewBox="0 0 24 24"
            >
              <path d="M12 12c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm0 2c-2.67 0-8 1.34-8 4v2h16v-2c0-2.66-5.33-4-8-4z" />
            </svg>
          </div>
        </div>
      </header>

      {/* Hero Image Section */}
      <div className="relative w-full h-[697px]">
        <Image
          src="/hero image.png"
          alt="DevLaunch Hero"
          fill
          className="object-cover"
          priority
        />

        {/* Try Now Button - positioned at bottom right of hero */}
        <button
          onClick={handleTryNow}
          className="absolute bottom-8 right-[100px] bg-[#D9D9D9] rounded-[60px] px-8 py-4 text-black text-[64px] font-normal leading-none hover:bg-white transition-colors cursor-pointer"
          style={{ fontFamily: "'BespokeSlab', serif" }}
        >
          Try Now
        </button>
      </div>
    </div>
  );
}
