"use client";
import React, { useState } from 'react';
import { ArrowUpRight, ShoppingCart, ArrowRight } from 'lucide-react';

/* 
// =============================================================================
// PREVIOUS HORIZONTAL SCROLLING DESIGN (Preserved for Reference)
// =============================================================================

const experiencesOld = [
  {
    year: "2023 - Present",
    role: "Web | Odoo ERP Developer",
    company: "String Technologies",
    description: "Leading development of high-performance web applications with a focus on MERN stack and secure architecture.",
    logo: "/string_transparent.png",
    current: true,
    achievements: [
      { icon: <Zap size={14} />, label: "Impact", val: "100% Satisfaction" },
      { icon: <Code size={14} />, label: "Stack", val: "MERN / Odoo" }
    ],
    bg: "https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?q=80&w=1200&auto=format&fit=crop"
  },
  ...
];

const CareerJourneyOld = () => {
  return (
    <section className="w-full bg-white py-24 px-6 md:px-16 overflow-hidden">
      ...
    </section>
  );
};
*/

// =============================================================================
// NEW VERTICAL CARD STACK DESIGN
// =============================================================================

const experiences = [
  {
    id: "02",
    role: "Web Solutions Engineer",
    company: "E-Digital Pakistan",
    logo: "/edp.png",
    title: "Scalable",
    accent: "Systems",
    color: "from-purple-600/40 to-pink-600/40",
    bg: "https://images.unsplash.com/photo-1549692520-acc6669e2f0c?q=80&w=1200&auto=format&fit=crop",
    technologies: ["MERN Stack", "Tailwind CSS", "REST APIs"],
    projects: ["E-commerce Platform", "Admin Dashboard"]
  },
  {
    id: "01",
    role: "Web | Odoo ERP Developer",
    company: "String Technologies",
    logo: "/string_transparent.png",
    title: "Enterprise",
    accent: "Solutions",
    color: "from-blue-600/40 to-indigo-600/40",
    bg: "https://images.unsplash.com/photo-1504384308090-c894fdcc538d?q=80&w=1200&auto=format&fit=crop",
    technologies: ["React", "Node.js", "Odoo", "PostgreSQL"],
    projects: ["Business ERP", "Enterprise Portal"]
  },

  {
    id: "03",
    role: "Lecturer & Robotech Lead",
    company: "Forward Girls College",
    logo: "/fgc_transparent.png",
    title: "Mentorship",
    accent: "Spark",
    color: "from-orange-600/40 to-red-600/40",
    // bg: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=1200&auto=format&fit=crop",'
    bg: './devimg.jpeg',
    technologies: ["Python", "C++", "Robotics", "IoT"],
    projects: ["STEM Curriculum", "Robo-Arm Prototype"]
  }
];

const CareerJourney = () => {
  const [activeIndex, setActiveIndex] = useState(1);

  return (
    <section className="w-full min-h-screen bg-[#FDFDFD] py-24 px-6 md:px-16 overflow-hidden flex items-center">
      <div className="w-full max-w-[1600px] mx-auto grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">

        {/* Left Column: Messaging */}
        <div className="flex flex-col gap-10 max-w-[650px]">
          <div className="flex flex-col gap-4">
            <div className="flex items-center gap-2">

              <div className="flex items-center gap-1.5 pt-8 md:pt-14 shrink-0">
                <div className="w-1.5 h-1.5 bg-black rounded-full" />
                <span className="text-[12px] font-medium text-black">Contact</span>
              </div>
              {/* <span className="text-[10px] font-black  tracking-[0.4em] text-black/60">Our Philosophy</span> */}
            </div>
            <h2 className="text-6xl md:text-[6rem] font-medium tracking-tighter leading-[0.99] text-black">
              Multiple Roles One Focus<br />

            </h2>
          </div>

          <div className="flex flex-col gap-6">
            <p className="text-2xl text-black/80 leading-relaxed max-w-[520px] font-medium">
              We are not building another forgettable tools, we built something that matters.
            </p>
            <p className="text-xl text-black/40 leading-relaxed max-w-[520px] font-light">
              Software that respects your time, delights your team, and actually delivers on its promises. No feature bloat. No dark patterns. Just tools that work.
            </p>
          </div>


          <div className="flex items-center gap-6 mt-4">
            <button className="bg-[#1A1A1A] text-white px-12 py-6 rounded-full flex items-center gap-4 group transition-all hover:bg-black hover:scale-105 shadow-2xl">
              <span className="text-sm font-black uppercase tracking-[0.2em]">Contact Us</span>
              <div className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center group-hover:bg-white/20 transition-all">
                <ArrowUpRight size={20} className="group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
              </div>
            </button>
          </div>
        </div>

        {/* Right Column: Interactive Vertical Stack */}
        <div className="relative h-[800px] w-full flex flex-col gap-6 py-4">
          {experiences.map((exp, idx) => {
            const isActive = activeIndex === idx;

            return (
              <div
                key={idx}
                onMouseEnter={() => setActiveIndex(idx)}
                className={`relative overflow-hidden transition-all duration-[800ms] ease-[cubic-bezier(0.16,1,0.3,1)] cursor-pointer
                  ${isActive ? 'flex-[6] rounded-[4rem] shadow-2xl' : 'flex-[0.6] rounded-[100px] opacity-100 hover:opacity-100 shadow-sm hover:shadow-md'}
                `}
              >
                {/* Background Image */}
                <img
                  src={exp.bg}
                  alt={exp.company}
                  className={`absolute inset-0 w-full h-full object-cover transition-all duration-[1200ms]
                    ${isActive ? 'scale-100 blur-0 grayscale-0' : 'scale-110 blur-[1px] grayscale-0 brightness-90'}
                  `}
                />

                {/* Dynamic Colorful Overlay */}
                <div className={`absolute inset-0 transition-all duration-700 bg-gradient-to-br ${exp.color} 
                  ${isActive ? 'opacity-40' : 'opacity-80'}
                `}></div>

                {/* Dark Gradient Overlay for text depth */}
                <div className={`absolute inset-0 transition-opacity duration-700
                  ${isActive ? 'bg-gradient-to-t from-black/90 via-black/20 to-transparent' : 'bg-black/20'}
                `}></div>

                {/* Content: Visible only when expanded */}
                <div className={`absolute inset-0 p-12 flex flex-col justify-between text-white transition-all duration-[800ms] delay-100
                  ${isActive ? 'opacity-100 translate-y-0 visible' : 'opacity-0 translate-y-20 invisible pointer-events-none'}
                `}>
                  {/* Top Row: Logo */}
                  <div className="flex justify-end">
                    <div className="w-16 h-16 bg-white/90 backdrop-blur-md rounded-2xl p-2 flex items-center justify-center shadow-2xl border border-white/40">
                      <img src={exp.logo} className="w-full h-full object-contain" alt="Logo" />
                    </div>
                  </div>

                  {/* Bottom Area: Title & Role */}
                  <div className="flex flex-col gap-6">
                    <h3 className="text-6xl md:text-[5.5rem] font-bold tracking-tighter leading-none">
                      {exp.title} <br />
                      <span className="font-serif italic font-normal tracking-normal text-[#D4FF59]">{exp.accent}</span>
                    </h3>

                    <div className="flex flex-col gap-2 border-l-2 border-[#D4FF59] pl-6 py-1">
                      <h4 className="text-2xl font-bold tracking-tight text-white">{exp.role}</h4>
                      <span className="text-sm font-medium text-[#D4FF59] uppercase tracking-widest">{exp.company}</span>
                    </div>
                  </div>
                </div>

                {/* Collapsed State: Logo and Company Label */}
                {!isActive && (
                  <div className="absolute inset-0 flex items-center justify-between px-10 pointer-events-none transition-all duration-500 opacity-100">
                    <div className="flex items-center gap-6">
                      <div className="w-10 h-10 rounded-full overflow-hidden border border-white/40 bg-white/20 backdrop-blur-md p-1.5 shadow-lg">
                        <img src={exp.logo} className="w-full h-full object-contain brightness-0 invert" alt="Tab Logo" />
                      </div>
                      <span className="text-[12px] font-black uppercase tracking-[0.5em] text-white whitespace-nowrap drop-shadow-md">
                        {exp.company}
                      </span>
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
};

export default CareerJourney;
