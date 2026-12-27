"use client";

import React, { useState, useEffect, useRef } from "react";
import Link from "next/link";
import { useRouter, usePathname } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowUpRight, ChevronDown, Moon, Sun } from "lucide-react";

const LIGHT_NAV_LINKS = [
  { label: "Services", href: "/services", badge: "13" },
  { label: "Work", href: "/work" },
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact-us" },
];

const OVERLAY_LINKS = [
  { label: "Work", href: "/work" },
  { label: "About", href: "/about" },
  { label: "Services", href: "/services" },
  { label: "Contact Us", href: "/contact-us" },
];

// Courses are standalone HTML files in /public/learn (see rewrites in next.config.ts),
// so they are linked with plain <a> tags instead of next/link.
const LEARN_LINKS = [{ label: "Learn C++", href: "/learn/cpp" }];

const LearnDropdown = ({ isDark }) => {
  const [open, setOpen] = useState(false);

  return (
    <div
      className="relative"
      onMouseEnter={() => setOpen(true)}
      onMouseLeave={() => setOpen(false)}
      onBlur={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget)) setOpen(false);
      }}
      onKeyDown={(e) => {
        if (e.key === "Escape") setOpen(false);
      }}
    >
      <button
        type="button"
        onClick={() => setOpen(true)}
        aria-expanded={open}
        aria-controls="learn-menu"
        className={`flex items-center gap-1 transition-opacity hover:opacity-100 ${open ? "opacity-100" : "opacity-80"
          }`}
      >
        Learn
        <ChevronDown
          className={`w-4 h-4 transition-transform duration-200 ${open ? "rotate-180" : ""
            }`}
        />
      </button>

      {/* pt-4 bridges the gap so the menu stays open while the mouse moves to it */}
      <div
        id="learn-menu"
        className={`absolute top-full left-1/2 -translate-x-1/2 pt-4 ${open ? "block" : "hidden"
          }`}
      >
        <div
          className={`min-w-[170px] rounded-2xl p-2 border shadow-lg ${isDark
            ? "bg-[#141414] text-white border-white/10"
            : "bg-white text-black border-black/[0.06]"
            }`}
        >
          {LEARN_LINKS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="block rounded-xl px-4 py-2.5 whitespace-nowrap hover:bg-[#D4FF59] hover:text-black transition-colors"
            >
              {item.label}
            </a>
          ))}
        </div>
      </div>
    </div>
  );
};

const Navbar = () => {
  const pathname = usePathname();
  const router = useRouter();
  const isHomePage = pathname === "/" || pathname === "/hero";

  const [isOpen, setIsOpen] = useState(false);
  const [isWithinHeroHeight, setIsWithinHeroHeight] = useState(true);
  const [scrollState, setScrollState] = useState({
    pathname,
    direction: "up",
  });
  const [isDarkPill, setIsDarkPill] = useState(false);
  const lastScrollY = useRef(0);

  useEffect(() => {
    const handleScroll = () => {
      const currentScrollY = window.scrollY;
      const heroEl = document.getElementById("hero-section");
      const heroThreshold = heroEl
        ? Math.max(heroEl.offsetHeight - 80, 120)
        : window.innerHeight * 0.8;

      setIsWithinHeroHeight(currentScrollY < heroThreshold);

      const delta = currentScrollY - lastScrollY.current;
      if (Math.abs(delta) > 5) {
        if (delta > 0 && currentScrollY > 80) {
          setScrollState({ pathname, direction: "down" });
        } else if (delta < 0) {
          setScrollState({ pathname, direction: "up" });
        }
        lastScrollY.current = currentScrollY;
      }
    };

    lastScrollY.current = window.scrollY;
    const rafId = window.requestAnimationFrame(handleScroll);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener("scroll", handleScroll);
    };
  }, [pathname]);

  const isHero = isHomePage && isWithinHeroHeight;
  const scrollDirection =
    scrollState.pathname === pathname ? scrollState.direction : "up";

  const handleLetsTalk = () => {
    setIsOpen(false);
    router.push("/contact-us");
  };

  // Other than the hero section: show the light pill bar when scrolling up (or at top of subpages),
  // otherwise collapse to only the right-side pill.
  const showLightPillNavbar = !isHero && scrollDirection === "up";
  const showRightPill = !isHero && !showLightPillNavbar;

  return (
    <>
      <div id="navbar-element">
        {/* ── STATE 1: HERO FULL-WIDTH BLACK BAR ── */}
        <motion.nav
          initial={false}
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
            <div className="hidden md:block pl-40 text-[16px] font-medium overflow-hidden cursor-default">
              <motion.p
                initial={{ y: 20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ duration: 0.8, ease: "easeOut", delay: 0.5 }}
                className="relative text-white"
              >
                Website Development &amp; Odoo ERP Solutions
                <motion.span
                  initial={{ scaleX: 0 }}
                  animate={{ scaleX: 1 }}
                  transition={{ duration: 0.8, delay: 1.2, ease: "easeOut" }}
                  className="absolute bottom-0 left-0 h-[1px] w-full bg-gradient-to-r from-[#D4FF59] to-transparent origin-left"
                />
              </motion.p>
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
                <div className="flex flex-col gap-[5px] items-end">
                  <div className="w-5 h-[1.5px] bg-white rounded-full" />
                  <div className="w-3.5 h-[1.5px] bg-white rounded-full" />
                </div>
                <span className="hidden sm:inline">Menu</span>
              </button>
            </div>
          </div>
        </motion.nav>

        {/* ── STATE 2: LIGHT PILL NAVBAR (non-hero scroll up / subpage top) ── */}
        <AnimatePresence>
          {showLightPillNavbar && (
            <motion.nav
              key="light-pill-navbar"
              initial={{ opacity: 0, y: -32 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -32 }}
              transition={{ duration: 0.3, ease: "easeInOut" }}
              className={`fixed top-3 md:top-4 left-1/2 -translate-x-1/2 z-[100] w-[calc(100%-24px)] md:w-[calc(100%-48px)] max-w-[1440px] rounded-full px-5 sm:px-8 py-2.5 sm:py-3 backdrop-blur-md transition-colors duration-300 ${isDarkPill
                ? "bg-[#141414]/95 text-white border border-white/10 shadow-[0_8px_30px_rgba(0,0,0,0.35)]"
                : "bg-[#F4F4F4]/95 text-black border border-black/[0.06] shadow-[0_8px_30px_rgba(0,0,0,0.06)]"
                }`}
            >
              <div className="flex items-center justify-between gap-4">
                {/* Left: Brand */}
                <Link
                  href="/"
                  className="font-bold text-xl md:text-2xl tracking-tight shrink-0"
                >
                  <span className={isDarkPill ? "text-[#D4FF59]" : "text-black"}>
                    x
                  </span>
                  Developer.
                </Link>

                {/* Center: Navigation Links (Desktop) */}
                <div className="hidden md:flex items-center gap-7 lg:gap-10 text-[15px] font-medium">
                  {LIGHT_NAV_LINKS.map((item) => {
                    const isActive =
                      pathname === item.href ||
                      (item.href !== "/" && pathname?.startsWith(item.href));

                    return (
                      <Link
                        key={item.label}
                        href={item.href}
                        className={`relative transition-opacity hover:opacity-100 ${isActive ? "opacity-100" : "opacity-80"
                          }`}
                      >
                        {item.label}
                        {item.badge && (
                          <span className="absolute -top-2.5 -right-4 bg-[#D4FF59] text-black text-[10px] font-bold px-1.5 py-[1px] rounded-full leading-tight">
                            {item.badge}
                          </span>
                        )}
                      </Link>
                    );
                  })}
                  <LearnDropdown isDark={isDarkPill} />
                </div>

                {/* Right: Theme Toggle + Connected Lime CTA Pill + Mobile Menu */}
                <div className="flex items-center gap-2.5 sm:gap-4 shrink-0">
                  <button
                    type="button"
                    onClick={() => setIsDarkPill((prev) => !prev)}
                    aria-label="Toggle navbar appearance"
                    className={`hidden md:flex items-center justify-center w-8 h-8 rounded-full transition-colors ${isDarkPill ? "hover:bg-white/10" : "hover:bg-black/5"
                      }`}
                  >
                    {isDarkPill ? (
                      <Sun className="w-4 h-4" />
                    ) : (
                      <Moon className="w-4 h-4 fill-current" />
                    )}
                  </button>

                  <Link
                    href="/contact-us"
                    className="group flex items-center gap-2 sm:gap-2.5 pl-1 pr-1.5 py-1 rounded-full bg-black text-white border border-white/15 hover:bg-[#D4FF59] hover:text-black hover:border-transparent transition-colors duration-300 shadow-sm"
                  >
                    <div className="w-7 h-7 sm:w-8 sm:h-8 rounded-full bg-[#D4FF59] overflow-hidden flex items-center justify-center shrink-0">
                      <img
                        src="/myprofile.jpeg"
                        alt="Profile"
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <span className="text-xs sm:text-sm font-medium tracking-wide whitespace-nowrap">
                      Let&apos;s talk
                    </span>
                    <span className="w-7 h-7 sm:w-8 sm:h-8 rounded-full bg-[#D4FF59] text-black group-hover:bg-black group-hover:text-[#D4FF59] flex items-center justify-center shrink-0 transition-colors duration-300">
                      <ArrowUpRight className="w-4 h-4 transition-transform duration-300 group-hover:rotate-45" />
                    </span>
                  </Link>

                  <button
                    onClick={() => setIsOpen(true)}
                    aria-label="Open Menu"
                    className={`md:hidden w-9 h-9 rounded-full flex items-center justify-center transition-colors ${isDarkPill ? "hover:bg-white/10" : "hover:bg-black/5"
                      }`}
                  >
                    <div className="flex flex-col gap-[5px] items-end">
                      <div
                        className={`w-5 h-[1.5px] rounded-full ${isDarkPill ? "bg-white" : "bg-black"
                          }`}
                      />
                      <div
                        className={`w-3.5 h-[1.5px] rounded-full ${isDarkPill ? "bg-white" : "bg-black"
                          }`}
                      />
                    </div>
                  </button>
                </div>
              </div>
            </motion.nav>
          )}
        </AnimatePresence>

        {/* ── STATE 3: FLOATING RIGHT-SIDE PILL (scroll down / default non-hero) ── */}
        <AnimatePresence>
          {showRightPill && (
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
      </div>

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
            <div className="flex-1 min-h-0 overflow-y-auto flex">
              <div className="m-auto py-4 flex flex-col items-center gap-4">
              {OVERLAY_LINKS.map((item) => (
                <Link
                  key={item.label}
                  href={item.href}
                  onClick={() => setIsOpen(false)}
                  className="text-5xl sm:text-6xl md:text-7xl font-medium hover:text-[#D4FF59] transition-colors"
                >
                  {item.label}
                </Link>
              ))}
              <div className="flex flex-col items-center gap-4">
                <p className="text-5xl sm:text-6xl md:text-7xl font-medium">
                  Learn
                </p>
                <div className="flex flex-wrap justify-center gap-3">
                  {LEARN_LINKS.map((item) => (
                    <a
                      key={item.href}
                      href={item.href}
                      className="px-6 py-2 rounded-full border border-white/30 text-lg md:text-xl font-medium hover:bg-[#D4FF59] hover:text-black hover:border-transparent transition-colors"
                    >
                      {item.label}
                    </a>
                  ))}
                </div>
              </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default Navbar;
