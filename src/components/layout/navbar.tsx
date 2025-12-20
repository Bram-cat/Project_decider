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
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Close mobile menu on route change
  useEffect(() => {
    setIsMobileMenuOpen(false);
  }, [pathname]);

  // Prevent scroll when mobile menu is open
  useEffect(() => {
    if (isMobileMenuOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "unset";
    }
    return () => {
      document.body.style.overflow = "unset";
    };
  }, [isMobileMenuOpen]);

  return (
    <>
      <motion.header
        initial={{ y: -100, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.8, ease: [0.25, 0.46, 0.45, 0.94] }}
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          isScrolled ? "py-3 md:py-4" : "py-4 md:py-6"
        }`}
      >
        <div className="max-w-[1400px] mx-auto px-4 md:px-8">
          <motion.nav
            className={`relative flex items-center justify-between rounded-full transition-all duration-500 ${
              isScrolled
                ? "bg-white/10 backdrop-blur-xl border border-white/10 px-4 md:px-6 py-2.5 md:py-3"
                : "bg-transparent px-2 py-2"
            }`}
            layout
          >
            {/* Logo */}
            <Link href="/" className="relative z-10">
              <motion.div
                className="flex items-center gap-2 md:gap-3"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
              >
                <div className="relative overflow-hidden rounded-xl md:rounded-2xl">
                  <Image
                    src="/Gemini_Generated_Image_luj7yluj7yluj7yl.png"
                    alt="SaaSpark Logo"
                    width={40}
                    height={40}
                    className="rounded-xl md:rounded-2xl w-10 h-10 md:w-[50px] md:h-[50px]"
                  />
                  <motion.div
                    className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent"
                    initial={{ x: "-100%" }}
                    whileHover={{ x: "100%" }}
                    transition={{ duration: 0.6 }}
                  />
                </div>
                <motion.span
                  className="text-white text-lg md:text-xl font-medium tracking-tight"
                  style={{ fontFamily: "'BespokeSlab', serif" }}
                >
                  SaaSpark
                </motion.span>
              </motion.div>
            </Link>

            {/* Desktop Navigation Items */}
            <div className="hidden md:flex items-center gap-1">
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

            {/* Desktop CTA Button */}
            <Link href="/get-started" className="hidden md:block">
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

            {/* Mobile Menu Button */}
            <motion.button
              className="md:hidden relative z-10 p-2 rounded-xl bg-white/5 border border-white/10"
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              whileTap={{ scale: 0.95 }}
              aria-label="Toggle menu"
            >
              <div className="w-5 h-5 flex flex-col justify-center items-center gap-1">
                <motion.span
                  className="block w-5 h-0.5 bg-white rounded-full"
                  animate={{
                    rotate: isMobileMenuOpen ? 45 : 0,
                    y: isMobileMenuOpen ? 3 : 0,
                  }}
                  transition={{ duration: 0.2 }}
                />
                <motion.span
                  className="block w-5 h-0.5 bg-white rounded-full"
                  animate={{
                    opacity: isMobileMenuOpen ? 0 : 1,
                  }}
                  transition={{ duration: 0.2 }}
                />
                <motion.span
                  className="block w-5 h-0.5 bg-white rounded-full"
                  animate={{
                    rotate: isMobileMenuOpen ? -45 : 0,
                    y: isMobileMenuOpen ? -3 : 0,
                  }}
                  transition={{ duration: 0.2 }}
                />
              </div>
            </motion.button>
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

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            className="fixed inset-0 z-40 md:hidden"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
          >
            {/* Backdrop */}
            <motion.div
              className="absolute inset-0 bg-black/80 backdrop-blur-xl"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsMobileMenuOpen(false)}
            />

            {/* Menu Content */}
            <motion.div
              className="absolute top-24 left-4 right-4 p-6 rounded-3xl bg-white/10 border border-white/10 backdrop-blur-xl"
              initial={{ opacity: 0, y: -20, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -20, scale: 0.95 }}
              transition={{ duration: 0.3, ease: [0.25, 0.46, 0.45, 0.94] }}
            >
              {/* Navigation Links */}
              <div className="space-y-2">
                {navItems.map((item, index) => {
                  const isActive = pathname === item.href;
                  return (
                    <motion.div
                      key={item.name}
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: index * 0.1 }}
                    >
                      <Link href={item.href}>
                        <motion.div
                          className={`flex items-center justify-between p-4 rounded-2xl transition-all ${
                            isActive
                              ? "bg-white/10 border border-white/20"
                              : "hover:bg-white/5"
                          }`}
                          whileTap={{ scale: 0.98 }}
                        >
                          <span
                            className={`text-lg font-medium ${
                              isActive ? "text-white" : "text-white/70"
                            }`}
                            style={{ fontFamily: "'BespokeSlab', serif" }}
                          >
                            {item.name}
                          </span>
                          {isActive && (
                            <motion.div
                              className="w-2 h-2 rounded-full bg-gradient-to-r from-purple-400 to-cyan-400"
                              initial={{ scale: 0 }}
                              animate={{ scale: 1 }}
                            />
                          )}
                        </motion.div>
                      </Link>
                    </motion.div>
                  );
                })}
              </div>

              {/* CTA Button */}
              <motion.div
                className="mt-6 pt-6 border-t border-white/10"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 }}
              >
                <Link href="/get-started">
                  <motion.button
                    className="w-full py-4 rounded-2xl bg-white text-black text-lg font-medium"
                    style={{ fontFamily: "'BespokeSlab', serif" }}
                    whileTap={{ scale: 0.98 }}
                  >
                    Get Started
                  </motion.button>
                </Link>
              </motion.div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
