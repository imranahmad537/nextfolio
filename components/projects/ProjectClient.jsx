"use client";

import React, { useRef, useState, useEffect, useCallback } from "react";
import { ArrowUpRight } from "lucide-react";
import ProjectMedia from "./ProjectMedia";

const projects = [
  { id: 1, category: 'MERN STACK', title: 'ICG Chemical Website', description: 'Robust and scalable web presence.', image: 'https://images.unsplash.com/photo-1532187863486-abf9dbad1b69?auto=format&fit=crop&q=80', link: 'https://www.icgchemicals.com', video: '/icg_chemical.mp4' },

  { id: 2, category: 'CORPORATE WEB', title: 'Strings Technologies Platform', description: 'High performance corporate visibility.', image: 'https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&q=80', link: '#' },

  // { id: 4, category: 'ODOO ERP', title: 'Medical Equipment ERP Solution', description: 'Streamlined healthcare operations.', image: 'https://images.unsplash.com/photo-1516549655169-df83a0774514?auto=format&fit=crop&q=80', link: '#' },
  { id: 6, category: 'AI / ML', title: 'AI Resume Analyzer', description: 'Automated candidate evaluation.', image: 'https://images.unsplash.com/photo-1586281380349-632531db7ed4?auto=format&fit=crop&q=80', link: '#' },
  {
    id: 4,
    category: 'WEB APP',
    title: 'Khalil Electronics – Installment & Recovery System',
    description: 'Installment sales, dues recovery, stock and payroll in one place.',
    image: '/projects/khalil-electronics.jpg',
    video: '/khalil-electronics-promo.mp4',
    link: 'https://khalil-electronics-app.vercel.app/',
  },
];

const PROJECTS_PER_SLIDE = 4;

const slides = Array.from(
  { length: Math.ceil(projects.length / PROJECTS_PER_SLIDE) },
  (_, slideIdx) => {
    const chunk = projects.slice(
      slideIdx * PROJECTS_PER_SLIDE,
      slideIdx * PROJECTS_PER_SLIDE + PROJECTS_PER_SLIDE
    );
    return {
      left: chunk.slice(0, 2),
      right: chunk.slice(2, 4),
    };
  }
);

export default function ProjectClient() {
  const scrollRef = useRef(null);
  const [activeIndex, setActiveIndex] = useState(0);

  const handleScroll = useCallback(() => {
    const container = scrollRef.current;
    if (!container) return;

    const slideEls = container.querySelectorAll("[data-project-slide]");
    if (!slideEls.length) return;

    const containerLeft = container.getBoundingClientRect().left;
    let closestIndex = 0;
    let minDistance = Infinity;

    slideEls.forEach((slide, idx) => {
      const distance = Math.abs(
        slide.getBoundingClientRect().left - containerLeft
      );
      if (distance < minDistance) {
        minDistance = distance;
        closestIndex = idx;
      }
    });

    setActiveIndex(closestIndex);
  }, []);

  useEffect(() => {
    const container = scrollRef.current;
    if (!container) return;

    container.addEventListener("scroll", handleScroll, { passive: true });
    return () => container.removeEventListener("scroll", handleScroll);
  }, [handleScroll]);

  const scrollToSlide = (index) => {
    const container = scrollRef.current;
    if (!container) return;

    const slideEls = container.querySelectorAll("[data-project-slide]");
    const targetSlide = slideEls[index];
    if (!targetSlide) return;

    container.scrollTo({
      left: targetSlide.offsetLeft - container.offsetLeft,
      behavior: "smooth",
    });
    setActiveIndex(index);
  };

  return (
    <section className="bg-white text-black py-12 sm:py-16 md:py-20 lg:py-24 px-4 sm:px-6 md:px-10 lg:px-16 relative">
      <div className="max-w-[1500px] 2xl:max-w-[1680px] mx-auto">

        {/* 1. MOBILE-ONLY HEADER: Placed above all cards on small screens */}
        <div className="block md:hidden mb-8 sm:mb-12">
          <div className="flex items-center gap-2 mb-2">
            <span className="w-1.5 h-1.5 rounded-full bg-black" />
            <span className="text-xs sm:text-sm font-medium tracking-widest">Our Work</span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-medium tracking-tight leading-[0.98]">
            Take a look at<br /> our projects
          </h2>
        </div>

        {/* 2. HORIZONTALLY SCROLLABLE 2-COLUMN STAGGERED SLIDES */}
        <div
          ref={scrollRef}
          className="flex overflow-x-auto snap-x snap-mandatory gap-8 md:gap-12 scroll-smooth [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
        >
          {slides.map((slide, slideIdx) => (
            <div
              key={slideIdx}
              data-project-slide
              className="shrink-0 w-full snap-start grid grid-cols-1 md:grid-cols-2 gap-10 sm:gap-12 md:gap-10 lg:gap-14 xl:gap-16 items-start"
            >
              {/* LEFT COLUMN */}
              <div className="flex flex-col gap-10 sm:gap-12 md:gap-12 lg:gap-16">
                {slide.left.map((project) => (
                  <ProjectCard key={project.id} project={project} />
                ))}

                {/* DESKTOP-ONLY CTA: Preserves original left-column CTA on first slide */}
                {slideIdx === 0 && (
                  <div className="hidden md:flex mt-4 lg:mt-8 flex-col items-start gap-5 lg:gap-6">
                    <h3 className="text-3xl lg:text-4xl xl:text-5xl font-medium tracking-tight leading-[1.05]">
                      Like what <br /> you see?
                    </h3>
                    <a
                      href="/contact-us"
                      className="inline-flex items-center gap-2 bg-[#D4FF59] text-black font-medium px-7 lg:px-8 py-3 rounded-full text-sm hover:opacity-90 transition-opacity w-max"
                    >
                      Contact us ↗
                    </a>
                  </div>
                )}
              </div>

              {/* RIGHT COLUMN */}
              <div className="flex flex-col gap-10 sm:gap-12 md:gap-12 lg:gap-16 md:pt-1">
                {/* DESKTOP-ONLY HEADER: Preserves original right-side desktop heading layout on first slide */}
                {slideIdx === 0 ? (
                  <div className="hidden md:block md:pl-4 lg:pl-10 xl:pl-16">
                    <div className="flex items-center gap-2 mb-2">
                      <span className="w-1.5 h-1.5 rounded-full bg-black" />
                      <span className="text-xs lg:text-sm font-medium tracking-widest">Our Work</span>
                    </div>
                    <h2 className="text-4xl lg:text-6xl xl:text-7xl font-medium tracking-tight leading-[0.95] lg:leading-[0.9]">
                      Take a look at<br /> our projects
                    </h2>
                  </div>
                ) : (
                  <div className="hidden md:block md:h-24 lg:h-32" aria-hidden="true" />
                )}

                {slide.right.map((project) => (
                  <ProjectCard key={project.id} project={project} />
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* POSITION DOT INDICATOR */}
        <div className="mt-8 sm:mt-10 flex items-center justify-center gap-2.5">
          {slides.map((_, index) => {
            const isActive = index === activeIndex;
            return (
              <button
                key={index}
                type="button"
                onClick={() => scrollToSlide(index)}
                aria-label={`Go to project slide ${index + 1}`}
                aria-current={isActive ? "true" : undefined}
                className={`h-2.5 rounded-full transition-all duration-300 cursor-pointer ${isActive
                  ? "w-8 bg-black shadow-[0_0_0_3px_rgba(212,255,89,0.65)]"
                  : "w-2.5 bg-black/20 hover:bg-black/45"
                  }`}
              />
            );
          })}
          <span className="ml-2 text-xs font-medium tracking-wider text-gray-500 tabular-nums">
            {String(activeIndex + 1).padStart(2, "0")} / {String(slides.length).padStart(2, "0")}
          </span>
        </div>

        {/* 3. MOBILE-ONLY CTA: Rendered directly after all cards on small screens */}
        <div className="flex md:hidden mt-12 sm:mt-16 flex-col items-center text-center gap-5 sm:gap-6">
          <h3 className="text-3xl sm:text-4xl font-medium tracking-tight">Like what <br /> you see?</h3>
          <a
            href="/contact-us"
            className="inline-flex items-center gap-2 bg-[#D4FF59] text-black font-medium px-8 py-3 rounded-full text-sm hover:opacity-90 transition-opacity w-max"
          >
            Contact us ↗
          </a>
        </div>

      </div>
    </section>
  );
}

function ProjectCard({ project }) {
  const isExternal = /^https?:\/\//i.test(project.link || "");

  return (
    <div className="group cursor-pointer">
      <a
        href={project.link}
        target={isExternal ? "_blank" : undefined}
        rel={isExternal ? "noopener noreferrer" : undefined}
        className="block"
      >
        <div className="relative aspect-[4/3] rounded-2xl sm:rounded-3xl lg:rounded-[2rem] overflow-hidden mb-4 sm:mb-5 lg:mb-6 bg-gray-100 border border-black/5">
          <ProjectMedia
            project={project}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
          />

          {/* Subtle Live Preview pill when card has a video */}
          {project.video && (
            <span className="absolute top-3 right-3 sm:top-4 sm:right-4 inline-flex items-center gap-1.5 bg-black/60 backdrop-blur-sm text-white text-[10px] font-medium uppercase tracking-wider px-2.5 py-1 rounded-full">
              <span className="w-1.5 h-1.5 rounded-full bg-[#D4FF59] animate-pulse" />
              Preview
            </span>
          )}

          {/* Hover gradient + floating View Project pill */}
          <div className="absolute inset-0 bg-gradient-to-t from-black/55 via-black/15 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end justify-between p-4 sm:p-6">
            <span className="text-white/90 text-xs sm:text-sm font-medium translate-y-2 group-hover:translate-y-0 transition-transform duration-300">
              {project.category}
            </span>
            <span className="inline-flex items-center gap-1.5 bg-[#D4FF59] text-black text-xs sm:text-sm font-semibold px-4 py-2 rounded-full shadow-md translate-y-2 group-hover:translate-y-0 transition-transform duration-300">
              View project <ArrowUpRight className="w-4 h-4" />
            </span>
          </div>
        </div>

        <p className="text-xs sm:text-sm text-gray-500 mb-1.5 sm:mb-2 font-medium inline-flex items-center gap-2">
          <span className="w-1.5 h-1.5 rounded-full bg-black/25 group-hover:bg-[#D4FF59] group-hover:ring-1 group-hover:ring-black/30 transition-colors" />
          {project.category}
        </p>
        <h3 className="text-xl sm:text-2xl lg:text-3xl font-medium tracking-tighter mb-2 sm:mb-3 group-hover:translate-x-1 transition-transform duration-300">
          {project.title}
        </h3>
        <p className="text-gray-600 text-sm md:text-base max-w-sm lg:max-w-md">{project.description}</p>
      </a>
    </div>
  );
}
// 'use client';

// import React, { useState, useEffect } from 'react';

// // Mock data based on the screenshot
// const projects = [
//     {
//         id: 1,
//         category: 'AI SYSTEM',
//         title: 'Automated object detection system',
//         description: 'Scaling visual inspections with advanced machine learning models to identify anomalies with high precision.',
//         bullets: [
//             'Increased detection accuracy by 45%',
//             'Reduced manual inspection time by 80%'
//         ],
//         image: 'https://images.unsplash.com/photo-1555255707-c07966088b7b?auto=format&fit=crop&q=80',
//         link: '#'
//     },
//     {
//         id: 2,
//         category: 'HEALTHCARE',
//         title: 'Caregiver support platform',
//         description: 'Empowering healthcare professionals with real-time data and comprehensive support tools for better patient outcomes.',
//         bullets: [
//             'Streamlined patient data access',
//             'Improved caregiver response times'
//         ],
//         image: 'https://images.unsplash.com/photo-1576091160550-2173d40d6c82?auto=format&fit=crop&q=80',
//         link: '#'
//     },
//     {
//         id: 3,
//         category: 'FINTECH',
//         title: 'Dynamic payment solution',
//         description: 'Driving user engagement through a unified brand experience and optimized strategy focused on branding and conversion.',
//         bullets: [
//             'Strengthened brand consistency across all touchpoints',
//             'Enhanced user engagement in business & personal segments'
//         ],
//         image: 'https://images.unsplash.com/photo-1556761175-5973dc0f32e7?auto=format&fit=crop&q=80',
//         link: '#'
//     },
//     {
//         id: 4,
//         category: 'HEALTHCARE AI',
//         title: 'Healthcare support platform with agentic AI',
//         description: 'Leveraging autonomous AI agents to handle complex administrative tasks and patient triaging securely.',
//         bullets: [
//             'Automated 60% of administrative workflows',
//             'HIPAA-compliant autonomous operations'
//         ],
//         image: 'https://images.unsplash.com/photo-1530497610245-94d3c16cda28?auto=format&fit=crop&q=80',
//         link: '#'
//     },
//     {
//         id: 5,
//         category: 'OPERATIONS',
//         title: 'Automating order management to reduce revenue leakage',
//         description: 'End-to-end automation of the supply chain order lifecycle to prevent missing invoices and lost revenue.',
//         bullets: [
//             'Recovered $2M in annual revenue leakage',
//             'Real-time order tracking and reconciliation'
//         ],
//         image: 'https://images.unsplash.com/photo-1586528116311-ad8ed7c66310?auto=format&fit=crop&q=80',
//         link: '#'
//     }
// ];

// const AUTOPLAY_DURATION = 6000; // 6 seconds per slide

// export default function ProjectCarousel() {
//     const [activeIndex, setActiveIndex] = useState(2); // Starting on the 3rd item like the screenshot
//     const [isPaused, setIsPaused] = useState(false);

//     useEffect(() => {
//         if (isPaused) return;

//         const timer = setInterval(() => {
//             setActiveIndex((current) => (current + 1) % projects.length);
//         }, AUTOPLAY_DURATION);

//         return () => clearInterval(timer);
//     }, [isPaused]);

//     const activeProject = projects[activeIndex];

//     return (
//         <div className="w-full max-w-7xl mx-auto p-4 md:p-8 font-sans">
//             {/* Section Heading */}
//             <div className="mb-8">
//                 <h2 className="text-3xl md:text-4xl font-bold text-gray-900 tracking-tight">
//                     Featured Projects
//                 </h2>
//                 <p className="mt-2 text-gray-600 text-base md:text-lg">
//                     Explore our recent case studies and success stories.
//                 </p>
//             </div>

//             {/* Inject custom animation for the progress bar */}
//             <style dangerouslySetInnerHTML={{
//                 __html: `
//         @keyframes timerProgress {
//           0% { width: 0%; }
//           100% { width: 100%; }
//         }
//         .animate-timer {
//           animation: timerProgress ${AUTOPLAY_DURATION}ms linear forwards;
//         }
//       `}} />

//             {/* Main Hero Card */}
//             <div
//                 className="relative w-full h-[500px] rounded-3xl overflow-hidden bg-neutral-900 shadow-2xl transition-all duration-500"
//                 onMouseEnter={() => setIsPaused(true)}
//                 onMouseLeave={() => setIsPaused(false)}
//             >
//                 {/* Background Image */}
//                 <div className="absolute inset-0 w-full h-full">
//                     <img
//                         src={activeProject.image}
//                         alt={activeProject.title}
//                         className="w-full h-full object-cover object-center opacity-80"
//                     />
//                 </div>

//                 {/* Gradient Overlay (Darker on the left for text readability) */}
//                 <div className="absolute inset-0 bg-gradient-to-r from-[#312a25] via-[#312a25]/80 to-transparent w-full md:w-3/4 lg:w-2/3" />

//                 {/* Content Wrapper */}
//                 <div className="relative z-10 flex flex-col justify-center h-full p-8 md:p-14 max-w-2xl text-white">
//                     <span className="text-xs font-bold tracking-[0.2em] text-gray-300 uppercase mb-4">
//                         {activeProject.category}
//                     </span>

//                     <h2 className="text-3xl md:text-5xl font-bold mb-6 leading-tight transition-all duration-300">
//                         {activeProject.title}
//                     </h2>

//                     <p className="text-gray-200 text-base md:text-lg mb-8 leading-relaxed">
//                         {activeProject.description}
//                     </p>

//                     {/* Faint Horizontal Divider */}
//                     <div className="h-px w-full bg-white/20 mb-6" />

//                     {/* Bullet Points */}
//                     <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
//                         {activeProject.bullets.map((bullet, idx) => (
//                             <div key={idx} className="text-sm text-gray-200 leading-relaxed">
//                                 {bullet}
//                             </div>
//                         ))}
//                     </div>

//                     {/* Link */}
//                     <a href={activeProject.link} className="inline-flex items-center gap-2 text-sm font-medium hover:text-gray-300 transition-colors group w-max">
//                         Read case study
//                         <svg
//                             className="w-4 h-4 transition-transform group-hover:translate-x-1"
//                             fill="none"
//                             viewBox="0 0 24 24"
//                             stroke="currentColor"
//                         >
//                             <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
//                         </svg>
//                     </a>
//                 </div>
//             </div>

//             {/* Bottom Navigation / Timer Indicators */}
//             <div className="mt-4 grid grid-cols-2 md:grid-cols-5 gap-2 md:gap-4 border-t border-gray-100 pt-2">
//                 {projects.map((project, index) => {
//                     const isActive = index === activeIndex;

//                     return (
//                         <button
//                             key={project.id}
//                             onClick={() => {
//                                 setActiveIndex(index);
//                                 // Temporarily pause auto-play when manually clicked to give user time to read
//                                 setIsPaused(true);
//                                 setTimeout(() => setIsPaused(false), AUTOPLAY_DURATION);
//                             }}
//                             className="relative flex flex-col items-start text-left p-3 pt-4 group h-full"
//                         >
//                             {/* Top border background line (inactive state) */}
//                             <div className="absolute top-0 left-0 w-full h-[3px] bg-transparent transition-colors group-hover:bg-gray-200" />

//                             {/* Active Animated Timer Line */}
//                             {isActive && (
//                                 <div
//                                     key={`timer-${activeIndex}-${isPaused ? 'paused' : 'playing'}`}
//                                     className={`absolute top-0 left-0 h-[3px] bg-[#ccff00] z-10 ${isPaused ? 'w-full' : 'animate-timer'}`}
//                                 />
//                             )}

//                             <span
//                                 className={`text-xs md:text-sm font-medium leading-tight transition-colors duration-300 ${isActive ? 'text-gray-900 font-bold' : 'text-gray-400 group-hover:text-gray-600'
//                                     }`}
//                             >
//                                 {project.title}
//                             </span>
//                         </button>
//                     );
//                 })}
//             </div>
//         </div>
//     );
// }










//10 Pearl Project Setion
// 'use client';

// import React, { useState, useEffect } from 'react';
// import Link from 'next/link';
// import { ArrowUpRight } from 'lucide-react';

// // ... (Keep your projects array and AUTOPLAY_DURATION constant as they are)
// const projects = [

//     {

//         id: 1,

//         category: 'MERN STACK',

//         title: 'ICG Chemical Website',

//         description: 'Built and maintained the official ICG Chemicals website, delivering a robust and scalable web presence.',

//         bullets: [

//             'Developed end-to-end using the MERN stack',

//             'Optimized database architecture for seamless content management'

//         ],

//         image: 'https://images.unsplash.com/photo-1532187863486-abf9dbad1b69?auto=format&fit=crop&q=80',

//         link: '#'

//     },

//     {

//         id: 2,

//         category: 'CORPORATE WEB',

//         title: 'Strings Technologies Platform',

//         description: 'Developed a responsive corporate website focused on high performance and maximum search engine visibility.',

//         bullets: [

//             'Built using Next.js for server-side rendering benefits',

//             'Implemented highly responsive, SEO-friendly design patterns'

//         ],

//         image: 'https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&q=80',

//         link: '#'

//     },

//     {

//         id: 3,

//         category: 'EDTECH',

//         title: 'Centralized Education Dashboard',

//         description: 'Designed and developed a unified dashboard system to manage administrative and academic data for schools and colleges.',

//         bullets: [

//             'Streamlined data accessibility for administrators',

//             'Centralized real-time tracking of institutional metrics'

//         ],

//         image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&q=80',

//         link: '#'

//     },

//     {

//         id: 4,

//         category: 'ODOO ERP',

//         title: 'Medical Equipment ERP Solution',

//         description: 'Customized and developed a comprehensive ERP system to streamline inventory and business operations in the healthcare sector.',

//         bullets: [

//             'Automated complex medical inventory tracking',

//             'Optimized end-to-end business process workflows'

//         ],

//         image: 'https://images.unsplash.com/photo-1516549655169-df83a0774514?auto=format&fit=crop&q=80',

//         link: '#'

//     },

//     {

//         id: 5,

//         category: 'GOV TECH',

//         title: 'Trade Testing Board Portal',

//         description: 'Developed an online affiliation and registration system for the Government of Khyber Pakhtunkhwa Trade Testing Board.',

//         bullets: [

//             'Engineered a secure, public-facing registration pipeline',

//             'Digitized and streamlined government affiliation protocols'

//         ],

//         image: 'https://images.unsplash.com/photo-1450101499163-c8848c66ca85?auto=format&fit=crop&q=80',

//         link: '#'

//     },

//     {

//         id: 6,

//         category: 'AI / ML',

//         title: 'AI Resume Analyzer',

//         description: 'Developed an intelligent, automated resume evaluation platform designed to parse and score candidate profiles.',

//         bullets: [

//             'Powered by Puter.js for advanced processing',

//             'Automated candidate evaluation and skills extraction'

//         ],

//         image: 'https://images.unsplash.com/photo-1586281380349-632531db7ed4?auto=format&fit=crop&q=80',

//         link: '#'

//     },

//     {

//         id: 7,

//         category: 'UI/UX DESIGN',

//         title: 'Product Showcase Website',

//         description: 'Created a highly responsive, high-performance product website featuring modern aesthetics, smooth cinematic animations, and premium glassmorphism effects.',

//         bullets: [

//             'Apple-level smooth scroll and animation performance',

//             'Futuristic UI/UX driving higher user engagement'

//         ],

//         image: 'https://images.unsplash.com/photo-1491933382434-500287f9b54b?auto=format&fit=crop&q=80',

//         link: '#'

//     }

// ];

// const AUTOPLAY_DURATION = 6000;
// export default function ProjectCarousel() {
//     const [activeIndex, setActiveIndex] = useState(0);
//     const [isPaused, setIsPaused] = useState(false);

//     useEffect(() => {
//         if (isPaused) return;
//         const timer = setInterval(() => {
//             setActiveIndex((current) => (current + 1) % projects.length);
//         }, AUTOPLAY_DURATION);
//         return () => clearInterval(timer);
//     }, [isPaused]);

//     const activeProject = projects[activeIndex];

//     return (
//         <div className="w-full font-sans">
//             {/* FULL WIDTH HEADING SECTION */}
//             <header className="grid grid-cols-1 md:grid-cols-12 p-10 gap-8 items-start">
//                 <div className="md:col-span-3 flex items-center gap-2">
//                     <span className="w-1.5 h-1.5 bg-[#D4FF59] rounded-full" />
//                     <span className="text-xs uppercase tracking-widest text-black">
//                         Our Expertise
//                     </span>
//                 </div>

//                 <div className="md:col-span-5">
//                     <h1 className="text-4xl md:text-3xl lg:text-4xl text-black font-medium leading-tight">
//                         Web Development & Digital Solutions That Grow Your Business
//                     </h1>
//                 </div>

//                 <div className="md:col-span-4 flex flex-col items-start md:items-end gap-6">
//                     <p className="text-gray-400 text-base md:text-lg max-w-[300px]">
//                         We build modern websites, scalable systems, and digital experiences
//                         that help businesses grow online.
//                     </p>

//                     <Link
//                         href="/work"
//                         className="bg-[#D4FF59] text-black px-6 py-2.5 rounded-full flex items-center gap-2 font-bold text-sm hover:scale-105 transition"
//                     >
//                         Explore Services <ArrowUpRight size={18} />
//                     </Link>
//                 </div>
//             </header>
//             {/* CONSTRAINED 7XL CONTENT AREA (Hero Card & Nav) */}
//             <div className="w-full max-w-7xl mx-auto p-4 md:p-8">
//                 <style dangerouslySetInnerHTML={{
//                     __html: `
//                         @keyframes timerProgress { 0% { width: 0%; } 100% { width: 100%; } }
//                         .animate-timer { animation: timerProgress ${AUTOPLAY_DURATION}ms linear forwards; }
//                         .hide-scrollbar::-webkit-scrollbar { display: none; }
//                         .hide-scrollbar { -ms-overflow-style: none; scrollbar-width: none; }
//                     `}} />

//                 {/* Main Hero Card */}
//                 <div
//                     className="relative w-full h-[500px] md:h-[550px] rounded-3xl overflow-hidden bg-neutral-900 shadow-2xl transition-all duration-500"
//                     onMouseEnter={() => setIsPaused(true)}
//                     onMouseLeave={() => setIsPaused(false)}
//                 >
//                     <div className="absolute inset-0 w-full h-full">
//                         <img src={activeProject.image} alt={activeProject.title} className="w-full h-full object-cover object-center opacity-40 md:opacity-80 transition-opacity duration-500" />
//                     </div>
//                     <div className="absolute inset-0 bg-gradient-to-t md:bg-gradient-to-r from-[#1c1c1c] via-[#1c1c1c]/90 to-transparent w-full md:w-3/4 lg:w-2/3" />
//                     <div className="relative z-10 flex flex-col justify-end md:justify-center h-full p-6 md:p-14 max-w-2xl text-white">
//                         <span className="text-xs font-bold tracking-[0.2em] text-gray-300 uppercase mb-3 md:mb-4">{activeProject.category}</span>
//                         <h2 className="text-3xl text-[#D4FF59] md:text-5xl font-bold mb-4 md:mb-6 leading-tight transition-all duration-300">{activeProject.title}</h2>
//                         <p className="text-gray-200 text-sm md:text-lg mb-6 md:mb-8 leading-relaxed">{activeProject.description}</p>
//                         <div className="h-px w-full bg-white/20 mb-6" />
//                         <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-6 mb-8">
//                             {activeProject.bullets.map((bullet, idx) => (
//                                 <div key={idx} className="text-sm text-gray-200 leading-relaxed flex items-start gap-2">
//                                     <span className="text-[#ccff00] mt-1">•</span>
//                                     <span>{bullet}</span>
//                                 </div>
//                             ))}
//                         </div>
//                         <a href={activeProject.link} className="inline-flex items-center gap-2 text-sm font-medium hover:text-[#D4FF59] transition-colors group w-max">
//                             View Project Details
//                             <svg className="w-4 h-4 transition-transform group-hover:translate-x-1" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" /></svg>
//                         </a>
//                     </div>
//                 </div>

//                 {/* Bottom Navigation */}
//                 <div className="mt-4 flex flex-row overflow-x-auto hide-scrollbar border-t border-gray-100 pt-2 gap-2 snap-x">
//                     {projects.map((project, index) => {
//                         const isActive = index === activeIndex;
//                         return (
//                             <button key={project.id} onClick={() => { setActiveIndex(index); setIsPaused(true); setTimeout(() => setIsPaused(false), AUTOPLAY_DURATION); }} className="relative flex flex-col items-start text-left p-3 pt-4 group min-w-[160px] flex-1 snap-start">
//                                 <div className="absolute top-0 left-0 w-full h-[3px] bg-transparent transition-colors group-hover:bg-gray-200" />
//                                 {isActive && <div key={`timer-${activeIndex}-${isPaused ? 'paused' : 'playing'}`} className={`absolute top-0 left-0 h-[3px] bg-[#ccff00] z-10 ${isPaused ? 'w-full' : 'animate-timer'}`} />}
//                                 <span className={`text-xs md:text-sm font-medium leading-tight transition-colors duration-300 line-clamp-2 ${isActive ? 'text-gray-900 font-bold' : 'text-gray-400 group-hover:text-gray-700'}`}>{project.title}</span>
//                             </button>
//                         );
//                     })}
//                 </div>
//             </div>
//         </div>
//     );
// }
