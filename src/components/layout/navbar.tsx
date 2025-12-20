"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";

const navItems = [
  { name: "Home", href: "/" },
  { name: "Products", href: "/get-started" },
  { name: "About", href: "/about" },
];

export function Navbar() {
  const pathname = usePathname();
  const [isScrolled, setIsScrolled] = useState(false);
  const [hoveredItem, setHoveredItem] = useState<string | null>(null);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <motion.header
      initial={{ y: -100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.8, ease: [0.25, 0.46, 0.45, 0.94] }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        isScrolled
          ? "py-4"
          : "py-6"
      }`}
    >
      <div className="max-w-[1400px] mx-auto px-8">
        <motion.nav
          className={`relative flex items-center justify-between rounded-full transition-all duration-500 ${
            isScrolled
              ? "bg-white/10 backdrop-blur-xl border border-white/10 px-6 py-3"
              : "bg-transparent px-2 py-2"
          }`}
          layout
        >
          {/* Logo */}
          <Link href="/" className="relative z-10">
            <motion.div
              className="flex items-center gap-3"
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
            >
              <div className="relative overflow-hidden rounded-2xl">
                <Image
                  src="/Gemini_Generated_Image_luj7yluj7yluj7yl.png"
                  alt="DevLaunch Logo"
                  width={50}
                  height={50}
                  className="rounded-2xl"
                />
                <motion.div
                  className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent"
                  initial={{ x: "-100%" }}
                  whileHover={{ x: "100%" }}
                  transition={{ duration: 0.6 }}
                />
              </div>
              <motion.span
                className="text-white text-xl font-medium tracking-tight hidden sm:block"
                style={{ fontFamily: "'BespokeSlab', serif" }}
              >
                DevLaunch
              </motion.span>
            </motion.div>
          </Link>

          {/* Navigation Items */}
          <div className="flex items-center gap-1">
            {navItems.map((item) => {
              const isActive = pathname === item.href;
              return (
                <Link key={item.name} href={item.href}>
                  <motion.div
                    className="relative px-5 py-2.5"
                    onHoverStart={() => setHoveredItem(item.name)}
                    onHoverEnd={() => setHoveredItem(null)}
                    whileTap={{ scale: 0.95 }}
                  >
                    {/* Hover/Active Background */}
                    <AnimatePresence>
                      {(hoveredItem === item.name || isActive) && (
                        <motion.div
                          className="absolute inset-0 rounded-full bg-white/10"
                          initial={{ opacity: 0, scale: 0.8 }}
                          animate={{ opacity: 1, scale: 1 }}
                          exit={{ opacity: 0, scale: 0.8 }}
                          transition={{ duration: 0.2 }}
                          layoutId="navHover"
                        />
                      )}
                    </AnimatePresence>

                    {/* Text */}
                    <motion.span
                      className={`relative z-10 text-base font-normal transition-colors duration-300 ${
                        isActive
                          ? "text-white"
                          : hoveredItem === item.name
                          ? "text-white"
                          : "text-white/60"
                      }`}
                      style={{ fontFamily: "'BespokeSlab', serif" }}
                    >
                      {item.name}
                    </motion.span>

                    {/* Active Indicator Dot */}
                    {isActive && (
                      <motion.div
                        className="absolute -bottom-1 left-1/2 w-1 h-1 rounded-full bg-white"
                        initial={{ scale: 0, x: "-50%" }}
                        animate={{ scale: 1, x: "-50%" }}
                        transition={{ duration: 0.2 }}
                      />
                    )}
                  </motion.div>
                </Link>
              );
            })}
          </div>

          {/* CTA Button */}
          <Link href="/get-started">
            <motion.button
              className="relative overflow-hidden px-6 py-2.5 rounded-full bg-white text-black text-base font-medium"
              style={{ fontFamily: "'BespokeSlab', serif" }}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              {/* Button shimmer effect */}
              <motion.div
                className="absolute inset-0 bg-gradient-to-r from-transparent via-black/10 to-transparent"
                initial={{ x: "-100%" }}
                whileHover={{ x: "100%" }}
                transition={{ duration: 0.5 }}
              />
              <span className="relative z-10">Get Started</span>
            </motion.button>
          </Link>
        </motion.nav>
      </div>

      {/* Gradient line under navbar when scrolled */}
      <AnimatePresence>
        {isScrolled && (
          <motion.div
            className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-white/20 to-transparent"
            initial={{ opacity: 0, scaleX: 0 }}
            animate={{ opacity: 1, scaleX: 1 }}
            exit={{ opacity: 0, scaleX: 0 }}
            transition={{ duration: 0.3 }}
          />
        )}
      </AnimatePresence>
    </motion.header>
  );
}
