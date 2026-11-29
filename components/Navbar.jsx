"use client";

import React, { useState, useEffect, useRef } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [isHero, setIsHero] = useState(true);
  const lastScrollY = useRef(0);
  const router = useRouter();

  useEffect(() => {
    const handleScroll = () => {
      const currentScrollY = window.scrollY;
      const heroThreshold = window.innerHeight * 0.8;
      setIsHero(currentScrollY < heroThreshold);
      lastScrollY.current = currentScrollY;
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll(); // set initial state
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleLetsTalk = () => {
    setIsOpen(false);
    router.push("/contact-us");
  };

  return (
    <>
      {/* ── STATE 1: HERO FULL-WIDTH BAR ── */}
      <motion.nav
        id="navbar-element"
        animate={{
          y: isHero ? 0 : -120,
          opacity: isHero ? 1 : 0,
        }}
        transition={{ duration: 0.35, ease: "easeInOut" }}
        style={{ pointerEvents: isHero ? "auto" : "none" }}
        className="fixed m-2 top-0 left-0 w-[calc(100%-16px)] z-[100] px-6 py-4 md:py-5 md:px-12 rounded-full md:rounded-xl bg-black text-white"
      >
        <div className="flex items-center justify-between max-w-[1600px] mx-auto">
          {/* Logo */}
          <Link href="/" className="font-bold text-xl md:text-2xl shrink-0">
            <span className="text-[#D4FF59]">x</span>Developer
          </Link>

          {/* Centre tagline — desktop only */}
          <div className="hidden md:flex items-center gap-2 text-[15px] font-medium">
            <span>Website Development</span>
            <span className="text-[#D4FF59]">&</span>
            <span>Odoo ERP Solutions</span>
          </div>

          {/* Right actions */}
          <div className="flex items-center gap-2 sm:gap-3">
            <Link
              href="/contact-us"
              className="flex items-center gap-2 pl-1 pr-4 py-1 rounded-full bg-white text-black hover:bg-[#D4FF59] transition-colors"
            >
              <div className="w-7 h-7 rounded-full bg-[#D4FF59] overflow-hidden flex items-center justify-center shrink-0">
                <img
                  src="/myprofile.jpeg"
                  alt="Profile"
                  className="w-full h-full object-cover"
                />
              </div>
              <span className="text-sm font-medium tracking-wide whitespace-nowrap">
                Let&apos;s talk
              </span>
            </Link>

            <button
              onClick={() => setIsOpen(true)}
              aria-label="Open Menu"
              className="flex items-center gap-1.5 text-sm font-medium hover:opacity-70 transition-opacity"
            >
              {/* hamburger lines */}
              <div className="flex flex-col gap-[5px] items-end">
                <div className="w-5 h-[1.5px] bg-white rounded-full" />
                <div className="w-3.5 h-[1.5px] bg-white rounded-full" />
              </div>
              <span className="hidden sm:inline">Menu</span>
            </button>
          </div>
        </div>
      </motion.nav>

      {/* ── STATE 2: FLOATING PILL (after hero) ── */}
      <AnimatePresence>
        {!isHero && (
          <motion.div
            key="floating-pill"
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3, ease: "easeInOut" }}
            className="fixed top-4 right-4 md:top-5 md:right-8 z-[100] flex items-center pointer-events-none"
          >
            <div className="pointer-events-auto flex items-center gap-2.5 bg-black/95 backdrop-blur-md text-white rounded-full shadow-lg border border-white/15 px-3 py-2 shrink-0">
              <Link
                href="/contact-us"
                className="flex items-center gap-2.5 pl-1 pr-4 py-1 rounded-full bg-white text-black hover:bg-[#D4FF59] transition-colors"
              >
                <div className="w-7 h-7 rounded-full bg-[#D4FF59] overflow-hidden flex items-center justify-center">
                  <img
                    src="/myprofile.jpeg"
                    alt="Profile"
                    className="w-full h-full object-cover"
                  />
                </div>
                <span className="text-sm font-medium tracking-wide">
                  Let&apos;s talk
                </span>
              </Link>

              <button
                onClick={() => setIsOpen(true)}
                aria-label="Open Menu"
                className="w-10 h-10 rounded-full flex items-center justify-center hover:bg-white/10 transition-colors group"
              >
                <div className="flex flex-col gap-[5px] items-end">
                  <div className="w-5 h-[1.5px] bg-white rounded-full transition-all duration-300 group-hover:w-3.5" />
                  <div className="w-3.5 h-[1.5px] bg-white rounded-full transition-all duration-300 group-hover:w-5" />
                </div>
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* ── FULLSCREEN MENU OVERLAY ── */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            id="navbar-overlay"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[200] bg-black text-white flex flex-col"
          >
            {/* Menu Header */}
            <div className="flex items-center justify-between px-6 m-1 py-6 md:px-12">
              <Link
                href="/"
                onClick={() => setIsOpen(false)}
                className="font-bold text-2xl"
              >
                <span className="text-[#D4FF59]">x</span>Developer
              </Link>
              <div className="flex items-center gap-6">
                <button
                  onClick={handleLetsTalk}
                  className="flex items-center gap-3 pl-1 pr-5 py-1 rounded-full border border-white/30 text-white hover:bg-white/5 transition-colors"
                >
                  <div className="w-8 h-8 rounded-full bg-[#D4FF59] overflow-hidden flex items-center justify-center">
                    <img
                      src="/myprofile.jpeg"
                      alt="Profile"
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <span className="text-[15px] font-medium tracking-wide">
                    Let&apos;s talk
                  </span>
                </button>

                <button
                  onClick={() => setIsOpen(false)}
                  className="flex items-center gap-3 group text-[#D4FF59] hover:opacity-80 transition-opacity"
                >
                  <div className="relative w-5 h-5 flex items-center justify-center overflow-hidden">
                    <motion.div
                      initial={{ opacity: 0, rotate: -90 }}
                      animate={{ opacity: 1, rotate: 0 }}
                      transition={{ duration: 0.5, ease: "easeOut" }}
                      className="absolute w-full h-full flex items-center justify-center"
                    >
                      <div className="absolute w-[22px] h-[2px] bg-[#D4FF59] rounded-full rotate-45 transition-transform duration-300 group-hover:rotate-180" />
                      <div className="absolute w-[22px] h-[2px] bg-[#D4FF59] rounded-full -rotate-45 transition-transform duration-300 group-hover:-rotate-180" />
                    </motion.div>
                  </div>
                  <motion.span
                    initial={{ opacity: 0, x: 10 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.5, delay: 0.1, ease: "easeOut" }}
                    className="font-medium text-xl tracking-wide"
                  >
                    Close
                  </motion.span>
                </button>
              </div>
            </div>

            {/* Menu Links */}
            <div className="flex-1 flex flex-col items-center justify-center gap-4">
              {[
                { label: "Work", href: "/work" },
                { label: "About", href: "/about" },
                { label: "Services", href: "/services" },
                { label: "Contact Us", href: "/contact-us" },
              ].map((item) => (
                <Link
                  key={item.label}
                  href={item.href}
                  onClick={() => setIsOpen(false)}
                  className="text-5xl sm:text-6xl md:text-8xl font-medium hover:text-[#D4FF59] transition-colors"
                >
                  {item.label}
                </Link>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default Navbar;
