
// "use client";
// import React, { useState, useEffect } from "react";
// import { ChevronDown, Menu, X, Sun, Moon } from "lucide-react";
// import { motion, AnimatePresence } from "framer-motion";

// const Navbar = () => {
//   const [isOpen, setIsOpen] = useState(false);
//   const [isAtTop, setIsAtTop] = useState(true);
//   const [services, setServices] = useState([]);

//   // Fetch services from DB
//   useEffect(() => {
//     const apiUrl = process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000";
//     fetch(`${apiUrl}/api/v1/services`)
//       .then((res) => res.json())
//       .then((data) => {
//         if (data.success && data.data) {
//           setServices(data.data.map(s => s.name || s.title));
//         }
//       })
//       .catch((err) => console.error("Failed to fetch services for navbar:", err));
//   }, []);

//   // Use default if DB is empty
//   const displayServices = services.length > 0
//     ? services
//     : ['Web Development', 'UI/UX Design', 'API Integration', 'App Scaling'];

//   // Scroll and Mouse tracking logic
//   useEffect(() => {
//     let lastScrollY = window.scrollY;

//     const handleScroll = () => {
//       const currentScrollY = window.scrollY;

//       // Full width vs Pill toggle
//       setIsAtTop(currentScrollY < 50);
//       lastScrollY = currentScrollY;
//     };

//     window.addEventListener("scroll", handleScroll, { passive: true });

//     return () => {
//       window.removeEventListener("scroll", handleScroll);
//     };
//   }, []);

//   return (
//     <>
//       <AnimatePresence>
//         <motion.nav
//           initial={{ y: -100, opacity: 0 }}
//           animate={{ y: 0, opacity: 1 }}
//           exit={{ y: -100, opacity: 0 }}
//           transition={{ duration: 0.3, ease: "easeOut" }}
//           className={`fixed top-0 left-1/2 -translate-x-1/2 z-[100] font-['Poppins'] transition-all duration-500 ease-in-out backdrop-blur-xl
//               ${isAtTop
//               ? 'w-full rounded-none bg-white/40 py-5 px-12'
//               : 'w-[95%] md:w-[85%] lg:w-[65%] translate-y-1 rounded-[2.5rem] bg-white/70 py-5'
//             }
//             `}
//         >
//           {/* Glassmorphism Container */}
//           <div className={`flex items-center justify-between px-6`}>
//             {/* Brand Logo */}
//             <a href="/" className="z-50 shrink-0">
//               <div className="flex items-center gap-2 group">
//                 <span className="text-2xl font-semibold tracking-tight hover:text-[#c1f238] transition-colors duration-300 text-slate-900">
//                   &Developer.
//                 </span>
//               </div>
//             </a>

//             {/* Desktop Links - Centered */}
//             <div className="hidden md:flex items-center justify-center gap-8 font-medium flex-1 text-slate-700">
//               <a href="/" className="transition-colors relative group text-sm hover:text-black">
//                 Home
//                 <span className="absolute -bottom-1 left-0 w-0 h-[2px] bg-[#c1f238] transition-all duration-300 group-hover:w-full"></span>
//               </a>

//               {/* Services Dropdown */}
//               <div className="relative group flex items-center gap-1 cursor-pointer py-2">
//                 <a href="/services" className="transition-colors text-sm hover:text-black">Services</a>
//                 <ChevronDown size={14} className="group-hover:rotate-180 transition-transform duration-300" />

//                 <div className="absolute top-full left-1/2 -translate-x-1/2 pt-2 opacity-0 invisible group-hover:visible group-hover:opacity-100 transition-all duration-300 min-w-[200px]">
//                   <div className="backdrop-blur-xl flex flex-col gap-1 w-full rounded-2xl p-3 shadow-xl divide-y bg-white/95 border border-slate-100 divide-slate-50">
//                     {displayServices.map((item, index) => (
//                       <a
//                         key={index}
//                         href="#services"
//                         className="px-4 py-2 hover:bg-[#c1f238]/10 rounded-xl hover:translate-x-1 transition-all text-sm text-slate-600 hover:text-black"
//                       >
//                         {item}
//                       </a>
//                     ))}
//                   </div>
//                 </div>
//               </div>

//               <a href="/work" className="transition-colors relative group text-sm hover:text-black">
//                 Work
//                 <span className="absolute -bottom-1 left-0 w-0 h-[2px] bg-[#c1f238] transition-all duration-300 group-hover:w-full"></span>
//               </a>
//               <a href="/about" className="transition-colors relative group text-sm hover:text-black">
//                 About
//                 <span className="absolute -bottom-1 left-0 w-0 h-[2px] bg-[#c1f238] transition-all duration-300 group-hover:w-full"></span>
//               </a>
//               <a href="/contact" className="transition-colors relative group text-sm hover:text-black">
//                 Contact
//                 <span className="absolute -bottom-1 left-0 w-0 h-[2px] bg-[#c1f238] transition-all duration-300 group-hover:w-full"></span>
//               </a>
//             </div>

//             <div className="hidden md:flex items-center gap-4 shrink-0">
//               <button className="px-8 py-3 rounded-full font-semibold text-sm transition-all hover:scale-105 active:scale-95 bg-[#c1f238] hover:bg-[#b2e02e] text-slate-900">
//                 Start a Project
//               </button>
//             </div>

//             {/* Mobile Toggle */}
//             <button
//               className="md:hidden p-2 text-slate-900"
//               onClick={() => setIsOpen(true)}
//             >
//               <Menu size={24} />
//             </button>
//           </div>
//         </motion.nav>
//       </AnimatePresence>

//       {/* Mobile Drawer (Full Screen Overlay) */}
//       <div className={`fixed inset-0 bg-slate-900/95 backdrop-blur-2xl z-[200] flex flex-col items-center justify-center gap-8 transition-transform duration-500 ease-in-out ${isOpen ? 'translate-x-0' : 'translate-x-full'}`}>
//         <button
//           className="absolute top-6 right-6 p-2 bg-white/10 hover:bg-white/20 text-white rounded-full backdrop-blur-sm transition-colors"
//           onClick={() => setIsOpen(false)}
//         >
//           <X size={28} />
//         </button>

//         <div className="flex flex-col items-center gap-6 w-full px-8">
//           {['Home', 'Services', 'Projects', 'About', 'Contact'].map((item) => (
//             <a
//               key={item}
//               href={item === "Home" ? "/" : item === "Projects" ? "/project" : `/${item.toLowerCase()}`}
//               className="text-4xl font-bold text-white hover:text-[#c1f238] transition-colors w-full text-center pb-4"
//               onClick={() => setIsOpen(false)}
//             >
//               {item}
//             </a>
//           ))}
//         </div>

//         <button className="mt-8 bg-[#c1f238] text-slate-900 px-12 py-4 rounded-full font-bold text-lg w-[80%] max-w-sm transition-all hover:scale-105">
//           Start a Project
//         </button>
//       </div>
//     </>
//   );
// };

// export default Navbar;


// before current, deployed version--------------------------------------------------------------------
// "use client";

// import React, { useState, useEffect } from "react";
// import { motion, AnimatePresence } from "framer-motion";
// import { CrossIcon, MenuIcon } from "lucide-react";

// const Navbar = () => {
//   const [isOpen, setIsOpen] = useState(false);
//   const [isVisible, setIsVisible] = useState(true);
//   const [isTop, setIsTop] = useState(true);
//   const [lastScrollY, setLastScrollY] = useState(0);

//   useEffect(() => {
//     const handleScroll = () => {
//       const currentScrollY = window.scrollY;
//       setIsTop(currentScrollY < 50);
//       if (currentScrollY > lastScrollY && currentScrollY > 100) {
//         setIsVisible(false);
//       } else {
//         setIsVisible(true);
//       }
//       setLastScrollY(currentScrollY);
//     };
//     window.addEventListener("scroll", handleScroll);
//     return () => window.removeEventListener("scroll", handleScroll);
//   }, [lastScrollY]);

//   return (
//     <>
//       {/* Main Navbar */}
//       <motion.nav
//         id="navbar-element"
//         initial={{ y: 0 }}
//         animate={{ y: isVisible ? 0 : -100 }}
//         className={`fixed m-2 rounded-xl top-0 left-0 w-[calc(100%-16px)] z-[100] px-6 py-5 md:px-12 transition-colors duration-500 ${isTop ? "bg-black text-white" : "bg-black text-white"
//           }`}
//       >
//         <div className="flex items-center justify-between max-w-[1600px] mx-auto">
//           <a href="/" className="font-bold text-2xl"><span className="text-[#D4FF59]">x</span>Developer</a>
//           <div className="hidden md:block pl-40 text-[16px] font-medium overflow-hidden cursor-default">
//             <motion.p
//               initial={{ y: 20, opacity: 0 }}
//               animate={{ y: 0, opacity: 1 }}
//               transition={{ duration: 0.8, ease: "easeOut", delay: 0.5 }}
//               className="relative text-white"
//             >
//               Website Development & Odoo ERP Solutions
//               {/* Subtle highlight effect that appears after text */}
//               <motion.span
//                 initial={{ scaleX: 0 }}
//                 animate={{ scaleX: 1 }}
//                 transition={{ duration: 0.8, delay: 1.2, ease: "easeOut" }}
//                 className="absolute bottom-0 left-0 h-[1px] w-full bg-gradient-to-r from-[#D4FF59] to-transparent origin-left"
//               />
//             </motion.p>
//           </div>
//           <div className="flex items-center gap-6">
//             <button className="flex items-center gap-3 pl-1 pr-5 py-1 rounded-full border border-white/30 text-white hover:bg-white/5 transition-colors">
//               <div className="w-8 h-8 rounded-full bg-[#D4FF59] overflow-hidden flex items-center justify-center">
//                 <img src="/myprofile.jpeg" alt="Profile" className="w-full h-full object-cover" />
//               </div>
//               <span className="text-[15px] font-medium tracking-wide">Let's talk</span>
//             </button>
//             <button onClick={() => setIsOpen(true)} className="flex items-center gap-3 group">
//               <div className="flex flex-col gap-[6px] items-end">
//                 <div className="w-6 h-[1.5px] bg-white rounded-full transition-all duration-300 group-hover:w-4"></div>
//                 <div className="w-4 h-[1.5px] bg-white rounded-full transition-all duration-300 group-hover:w-6"></div>
//               </div>
//               <span className="text-white font-medium text-lg tracking-wide">Menu</span>
//             </button>
//           </div>
//         </div>
//       </motion.nav>

//       {/* Full Screen Menu Overlay */}
//       <AnimatePresence>
//         {isOpen && (
//           <motion.div
//             id="navbar-overlay"
//             initial={{ opacity: 0 }}
//             animate={{ opacity: 1 }}
//             exit={{ opacity: 0 }}
//             className="fixed inset-0 z-[200] bg-black text-white flex flex-col"
//           >
//             {/* Menu Header */}
//             <div className="flex items-center justify-between px-6 m-1 py-6 md:px-12">
//               <a href="/" className="font-bold text-2xl">m</a>
//               <div className="flex items-center gap-6">
//                 <button className="flex items-center gap-3 pl-1 pr-5 py-1 rounded-full border border-white/30 text-white hover:bg-white/5 transition-colors">
//                   <div className="w-8 h-8 rounded-full bg-[#D4FF59] overflow-hidden flex items-center justify-center">
//                     <img src="/myprofile.jpeg" alt="Profile" className="w-full h-full object-cover" />
//                   </div>
//                   <span className="text-[15px] font-medium tracking-wide">Let's talk</span>
//                 </button>
//                 <button onClick={() => setIsOpen(false)} className="flex items-center gap-3 group text-[#D4FF59] hover:opacity-80 transition-opacity">
//                   <div className="relative w-5 h-5 flex items-center justify-center overflow-hidden">
//                     <motion.div 
//                       initial={{ opacity: 0, rotate: -90 }} 
//                       animate={{ opacity: 1, rotate: 0 }} 
//                       transition={{ duration: 0.5, ease: "easeOut" }}
//                       className="absolute w-full h-full flex items-center justify-center"
//                     >
//                       <div className="absolute w-[22px] h-[2px] bg-[#D4FF59] rounded-full rotate-45 transition-transform duration-300 group-hover:rotate-180"></div>
//                       <div className="absolute w-[22px] h-[2px] bg-[#D4FF59] rounded-full -rotate-45 transition-transform duration-300 group-hover:-rotate-180"></div>
//                     </motion.div>
//                   </div>
//                   <motion.span 
//                     initial={{ opacity: 0, x: 10 }}
//                     animate={{ opacity: 1, x: 0 }}
//                     transition={{ duration: 0.5, delay: 0.1, ease: "easeOut" }}
//                     className="font-medium text-xl tracking-wide"
//                   >
//                     Close
//                   </motion.span>
//                 </button>
//               </div>
//             </div>

//             {/* Menu Links */}
//             <div className="flex-1 flex flex-col items-center justify-center gap-4">
//               {['Work', 'About', 'Services', 'From the Studio', "FAQ's"].map((item) => (
//                 <a key={item} href={`/${item.toLowerCase().replace(/[' ]/g, '')}`} className="text-6xl md:text-8xl font-medium hover:text-[#D4FF59] transition-colors">
//                   {item}
//                 </a>
//               ))}
//             </div>
//           </motion.div>
//         )}
//       </AnimatePresence>
//     </>
//   );
// };

// export default Navbar;

"use client";

import React, { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { MenuIcon, Moon } from "lucide-react";

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [isHero, setIsHero] = useState(true);
  const [scrollDirection, setScrollDirection] = useState("up");
  const lastScrollY = useRef(0);

  useEffect(() => {
    const handleScroll = () => {
      const currentScrollY = window.scrollY;

      const heroThreshold = window.innerHeight * 0.8;
      setIsHero(currentScrollY < heroThreshold);

      if (currentScrollY > lastScrollY.current && currentScrollY > 100) {
        setScrollDirection("down");
      } else if (currentScrollY < lastScrollY.current) {
        setScrollDirection("up");
      }

      lastScrollY.current = currentScrollY;
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToForm = () => {
    setIsOpen(false);
    const formElement = document.getElementById("contact-form");
    if (formElement) {
      formElement.scrollIntoView({ behavior: "smooth" });
    } else {
      window.location.href = "#contact-form";
    }
  };

  // Show unified bar ONLY inside the Hero section
  const showHeroNavbar = isHero;
  // Show 3 separate black floating blocks outside the Hero (both scroll down and scroll up)
  const showSplitFloatingNavbar =
    !isHero && (scrollDirection === "down" || scrollDirection === "up");

  const floatingBlockClass =
    "bg-black/95 backdrop-blur-md text-white rounded-full shadow-lg border border-white/15";

  return (
    <>
      {/* 1. HERO NAVBAR (Original unified bar inside Hero) */}
      <motion.nav
        id="navbar-element"
        initial={{ y: 0 }}
        animate={{
          y: showHeroNavbar ? 0 : -120,
          opacity: showHeroNavbar ? 1 : 0,
        }}
        transition={{ duration: 0.35, ease: "easeInOut" }}
        className="fixed m-2 top-0 left-0 w-[calc(100%-16px)] z-[100] px-6 py-4 md:py-5 md:px-12 transition-colors duration-300 rounded-full md:rounded-xl bg-black text-white shadow-none pointer-events-auto"
      >
        <div className="flex items-center justify-between max-w-[1600px] mx-auto">
          {/* Logo */}
          <a href="/" className="font-bold text-2xl">
            <span className="text-[#D4FF59]">x</span>Developer
            <span className="inline md:hidden">.</span>
          </a>

          {/* Center Tagline */}
          <div className="hidden md:block pl-40 text-[16px] font-medium overflow-hidden cursor-default">
            <motion.p
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ duration: 0.8, ease: "easeOut", delay: 0.5 }}
              className="relative transition-colors duration-300 text-white"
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

          {/* Desktop Right Actions */}
          <div className="hidden md:flex items-center gap-6">
            <button
              onClick={scrollToForm}
              className="flex items-center gap-3 pl-1 pr-5 py-1 rounded-full border transition-colors border-white/30 text-white hover:bg-white/10"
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
              onClick={() => setIsOpen(true)}
              className="flex items-center gap-3 group"
            >
              <div className="flex flex-col gap-[6px] items-end">
                <div className="w-6 h-[1.5px] rounded-full transition-all duration-300 group-hover:w-4 bg-white" />
                <div className="w-4 h-[1.5px] rounded-full transition-all duration-300 group-hover:w-6 bg-white" />
              </div>
              <span className="font-medium text-lg tracking-wide transition-colors duration-300 text-white">
                Menu
              </span>
            </button>
          </div>

          {/* Mobile Right Side */}
          <div className="flex md:hidden items-center gap-4">
            <button className="transition-colors hover:text-[#D4FF59] text-white">
              <Moon size={20} />
            </button>
            <button
              onClick={() => setIsOpen(true)}
              className="flex items-center justify-center w-10 h-10"
            >
              <MenuIcon size={24} className="text-white" />
            </button>
          </div>
        </div>
      </motion.nav>

      {/* 2. SEPARATE BLACK FLOATING SECTIONS (Outside Hero — both scroll up & scroll down) */}
      <AnimatePresence>
        {showSplitFloatingNavbar && (
          <motion.div
            key={`split-nav-${scrollDirection}`}
            initial={{ y: -80, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: -80, opacity: 0 }}
            transition={{ duration: 0.28, ease: "easeOut" }}
            className="fixed top-4 left-4 right-4 md:top-5 md:left-8 md:right-8 z-[100] flex items-center justify-between gap-3 pointer-events-none"
          >
            {/* LEFT: Separate Logo Pill */}
            <a
              href="/"
              className={`pointer-events-auto ${floatingBlockClass} px-5 py-2.5 font-bold text-xl md:text-2xl shrink-0 hover:border-white/30 transition-colors`}
            >
              <span className="text-[#D4FF59]">x</span>Developer
              <span className="inline md:hidden">.</span>
            </a>

            {/* MIDDLE: Separate Tagline Pill */}
            <div
              className={`pointer-events-auto hidden md:flex items-center overflow-hidden ${floatingBlockClass} px-6 py-3 text-sm lg:text-[15px] font-medium text-white cursor-default`}
            >
              <motion.p
                initial={{ y: 20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ duration: 0.8, ease: "easeOut", delay: 0.2 }}
                className="relative transition-colors duration-300 text-white"
              >
                Website Development &amp; Odoo ERP Solutions
                <motion.span
                  initial={{ scaleX: 0 }}
                  animate={{ scaleX: 1 }}
                  transition={{ duration: 0.8, delay: 0.6, ease: "easeOut" }}
                  className="absolute bottom-0 left-0 h-[1px] w-full bg-gradient-to-r from-[#D4FF59] to-transparent origin-left"
                />
              </motion.p>
            </div>

            {/* RIGHT: Separate Actions Pill */}
            <div
              className={`pointer-events-auto flex items-center gap-2.5 ${floatingBlockClass} px-3 py-2 shrink-0`}
            >
              <button
                onClick={scrollToForm}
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
              </button>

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

      {/* 3. FULL SCREEN MENU OVERLAY */}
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
              <a href="/" className="font-bold text-2xl">
                <span className="text-[#D4FF59]">x</span>Developer
              </a>
              <div className="flex items-center gap-6">
                <button
                  onClick={scrollToForm}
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
              {["Work", "About", "Services", "Contact Us", "FAQ's"].map(
                (item) => (
                  <a
                    key={item}
                    href={`/${item.toLowerCase().replace(/[' ]/g, "")}`}
                    onClick={() => setIsOpen(false)}
                    className="text-6xl md:text-8xl font-medium hover:text-[#D4FF59] transition-colors"
                  >
                    {item}
                  </a>
                )
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default Navbar;