"use client";

import React from "react";
import { ArrowRight } from "lucide-react";

export default function PortfolioHero() {
  return (
    <div className="min-h-screen relative bg-white text-black font-sans overflow-hidden flex flex-col justify-between selection:bg-[#D4FF59]/40">

      {/* Top Header / Branding */}
      <header className="absolute top-8 left-0 right-0 flex justify-between items-center px-6 md:px-12 z-20 max-w-[1400px] mx-auto w-full">
        <div className="flex items-center gap-3 cursor-pointer group">
          <div className="w-8 h-8 rounded-full bg-gradient-to-br from-[#D4FF59] to-gray-300 flex items-center justify-center text-black font-bold text-sm shadow-[0_0_15px_rgba(212,255,89,0.5)] group-hover:scale-105 transition-transform">
            IA
          </div>
          <span className="text-lg font-medium tracking-tight text-gray-800 group-hover:text-black transition-colors">
            Imran Ahmad
          </span>
        </div>

        <div className="hidden md:block text-xs font-bold tracking-[0.2em] text-gray-400 uppercase">
          Software Developer
        </div>
      </header>

      {/* Main Content Area */}
      <main className="flex-1 flex flex-col items-center justify-center pt-32 pb-40 relative z-10 w-full px-4 md:px-8 max-w-[1200px] mx-auto text-center">

        {/* Author Avatar */}
        <div className="mb-8 md:mb-12 relative inline-block">
          <div className="absolute inset-0 bg-[#D4FF59] rounded-full blur-xl opacity-40"></div>
          <img
            src="/prpic.jpeg"
            alt="Imran Ahmad"
            className="w-20 h-20 md:w-24 md:h-24 rounded-full object-cover grayscale hover:grayscale-0 transition-all duration-500 border border-black/5 relative z-10 shadow-lg"
          />
        </div>

        {/* Main Headline */}
        <div className="flex flex-col items-center justify-center w-full">
          <h1 className="text-5xl md:text-[5.5rem] lg:text-[7rem] font-serif tracking-tight leading-[0.95] text-black">
            Build. Launch. <span className="font-light italic pr-2">Scale.</span>
          </h1>

          <h1 className="text-4xl md:text-[4.5rem] lg:text-[6rem] font-serif tracking-tight leading-[1] text-gray-400 mt-2 md:mt-4">
            Without the complexity.
          </h1>

          <p className="font-sans text-base md:text-lg text-gray-600 max-w-2xl tracking-wide leading-relaxed mt-8 md:mt-10">
            I specialize in building high-performance, scalable web applications
            that help businesses ship fast and grow without limits.
          </p>
        </div>

        {/* Call to Action Buttons */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-6 mt-12 md:mt-16 w-full">

          {/* Secondary Button */}
          <a href="#contact" className="w-full sm:w-auto px-8 py-3.5 rounded-full text-sm font-medium text-gray-600 border border-black/10 hover:bg-black/5 hover:text-black transition-all flex items-center justify-center gap-2 group">
            Have a Problem?
          </a>

          {/* Primary Glow Button */}
          <div className="relative group cursor-pointer w-full sm:w-auto">
            {/* Soft Glow Behind Button */}
            <div className="absolute -inset-1 bg-gradient-to-r from-[#D4FF59] via-gray-300 to-[#D4FF59] rounded-full blur-md opacity-60 group-hover:opacity-100 transition duration-500"></div>

            <button className="relative w-full sm:w-auto px-8 py-3.5 bg-black border border-black rounded-full text-sm font-bold text-white hover:text-[#D4FF59] transition-colors flex items-center justify-center gap-2 shadow-xl">
              See What I've Built
              <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
            </button>
          </div>

        </div>
      </main>

      {/* Background Elegant Waves (CSS Only - Light Mode Adjusted) */}
      <div className="absolute bottom-0 left-0 right-0 h-[60vh] overflow-hidden pointer-events-none z-0">
        {/* Core bottom ambient light */}
        <div className="absolute bottom-[-20%] left-1/2 -translate-x-1/2 w-full h-[60%] bg-gradient-to-t from-[#D4FF59]/20 via-gray-100/50 to-transparent blur-[60px]" />

        {/* Abstract sweeping lines optimized for white background */}
        <div className="absolute bottom-[-60%] left-[-10%] w-[120%] h-[120%] rounded-[100%] border-t-[2px] border-[#D4FF59] shadow-[0_-10px_40px_rgba(212,255,89,0.3)] transform -rotate-6" />

        <div className="absolute bottom-[-45%] left-[-20%] w-[140%] h-[100%] rounded-[100%] border-t-[1px] border-black/10 shadow-[0_-5px_50px_rgba(0,0,0,0.03)] transform rotate-3" />

        <div className="absolute bottom-[-55%] left-[-5%] w-[110%] h-[100%] rounded-[100%] border-t-[3px] border-black/5 shadow-[0_-10px_60px_rgba(0,0,0,0.04)] transform -rotate-2" />

        <div className="absolute bottom-[-50%] left-[-15%] w-[130%] h-[100%] rounded-[100%] border-t-[4px] border-[#D4FF59]/50 shadow-[0_-5px_50px_rgba(212,255,89,0.2)] transform rotate-1" />
      </div>

      {/* Floating Bottom Navigation */}
      <nav className="fixed bottom-6 left-1/2 -translate-x-1/2 z-50 flex items-center bg-white/90 border border-black/10 rounded-full p-2 gap-2 shadow-[0_10px_40px_rgba(0,0,0,0.08)] backdrop-blur-xl">
        <div className="flex items-center gap-6 text-sm text-gray-500 font-medium px-6">
          <a href="#about" className="hover:text-black transition-colors">About</a>
          <a href="#projects" className="hover:text-black transition-colors">Projects</a>
          <a href="#experience" className="hover:text-black transition-colors hidden sm:block">Experience</a>
        </div>

        <div className="flex items-center pl-4 border-l border-black/10">
          <button className="px-6 py-2 text-sm font-bold text-black bg-[#D4FF59] rounded-full hover:bg-black hover:text-white transition-colors">
            Hire Me
          </button>
        </div>
      </nav>

    </div>
  );
}