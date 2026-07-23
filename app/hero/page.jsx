"use client";

import React from "react";

export default function ShareioHero() {
    return (
        <div className="min-h-screen relative bg-black text-white font-sans overflow-hidden flex flex-col justify-between selection:bg-purple-500/30">

            {/* Top Logo */}
            <header className="absolute top-8 left-0 right-0 flex justify-center z-20">
                <div className="flex items-center gap-1.5 opacity-90 hover:opacity-100 transition-opacity cursor-pointer">
                    <div className="flex items-center gap-0.5">
                        <div className="w-4 h-4 rounded-full bg-white"></div>
                        <div className="w-2 h-2 rounded-full bg-white"></div>
                    </div>
                    <span className="text-xl font-medium tracking-tight">shareio</span>
                </div>
            </header>

            {/* Main Content Area */}
            <main className="flex-1 flex flex-col items-center justify-center pt-32 pb-40 relative z-10 w-full px-4 md:px-8 max-w-[1400px] mx-auto">
                <div className="w-full flex flex-col items-center md:items-start text-center md:text-left mx-auto max-w-fit">

                    {/* Main Headline & Subtext Grid */}
                    <div className="flex flex-col">
                        <h1 className="text-6xl md:text-[6.5rem] lg:text-[8rem] font-serif tracking-tight leading-[0.9] text-gray-100">
                            It's now way <span className="font-light italic pr-2">easier</span>
                        </h1>

                        <div className="flex flex-col lg:flex-row items-center lg:items-end justify-between gap-6 lg:gap-12 mt-2 lg:mt-0">
                            <h1 className="text-6xl md:text-[6.5rem] lg:text-[8rem] font-serif tracking-tight leading-[0.9] text-gray-100">
                                to earn a living
                            </h1>

                            <p className="font-sans text-sm md:text-base text-gray-400 max-w-sm tracking-wide leading-relaxed lg:pb-3 text-center lg:text-left">
                                Protect and profit from your content<br className="hidden md:block" />
                                with our upload-free, customizable<br className="hidden md:block" />
                                paywall compatible with all file types,<br className="hidden md:block" />
                                social feeds, and cloud platforms
                            </p>
                        </div>
                    </div>

                    {/* Central Glow Button */}
                    <div className="w-full flex justify-center lg:justify-center mt-16 md:mt-24 lg:-ml-32">
                        <div className="relative group cursor-pointer">
                            {/* Multicolored Glow Behind Button */}
                            <div className="absolute -inset-1.5 bg-gradient-to-r from-orange-400 via-purple-500 to-cyan-400 rounded-full blur-md opacity-60 group-hover:opacity-100 transition duration-500"></div>

                            <button className="relative px-8 py-3.5 bg-[#0a0a0a] border border-white/10 rounded-full text-sm font-medium text-gray-100 hover:text-white transition-colors">
                                Start earning now
                            </button>
                        </div>
                    </div>

                </div>
            </main>

            {/* Background Neon Glowing Waves (CSS Only) */}
            <div className="absolute bottom-0 left-0 right-0 h-[60vh] overflow-hidden pointer-events-none z-0">
                {/* Core bottom glow */}
                <div className="absolute bottom-[-20%] left-1/2 -translate-x-1/2 w-full h-[60%] bg-gradient-to-t from-purple-900/40 via-cyan-900/20 to-transparent blur-[80px]" />

                {/* Abstract sweeping lines mimicking the screenshot */}
                <div className="absolute bottom-[-60%] left-[-10%] w-[120%] h-[120%] rounded-[100%] border-t-[2px] border-yellow-500/30 shadow-[0_-10px_40px_rgba(234,179,8,0.2)] transform -rotate-6" />

                <div className="absolute bottom-[-45%] left-[-20%] w-[140%] h-[100%] rounded-[100%] border-t-[3px] border-cyan-400/40 shadow-[0_-5px_50px_rgba(34,211,238,0.3)] transform rotate-3" />

                <div className="absolute bottom-[-55%] left-[-5%] w-[110%] h-[100%] rounded-[100%] border-t-[1px] border-purple-500/50 shadow-[0_-10px_60px_rgba(168,85,247,0.4)] transform -rotate-2" />

                <div className="absolute bottom-[-50%] left-[-15%] w-[130%] h-[100%] rounded-[100%] border-t-[4px] border-green-400/20 shadow-[0_-5px_50px_rgba(74,222,128,0.2)] transform rotate-1" />

                <div className="absolute bottom-[-35%] left-[10%] w-[80%] h-[80%] rounded-[100%] border-t-[2px] border-pink-500/30 shadow-[0_-5px_30px_rgba(236,72,153,0.3)] transform -rotate-12" />
            </div>

            {/* Floating Bottom Navigation */}
            <nav className="fixed bottom-6 left-1/2 -translate-x-1/2 z-50 flex items-center bg-[#121212]/80 border border-white/5 rounded-full p-2 gap-2 shadow-2xl backdrop-blur-xl">
                {/* Nav Logo */}
                <div className="flex items-center gap-1 pl-4 pr-4 md:pr-8 cursor-pointer opacity-80 hover:opacity-100 transition-opacity">
                    <div className="w-4 h-4 rounded-full bg-white"></div>
                    <div className="w-2 h-2 rounded-full bg-white"></div>
                </div>

                {/* Nav Links */}
                <div className="hidden lg:flex items-center gap-8 text-sm text-gray-400 font-medium px-6 border-l border-white/10">
                    <a href="#" className="hover:text-white transition-colors">Features</a>
                    <a href="#" className="hover:text-white transition-colors">Community</a>
                    <a href="#" className="hover:text-white transition-colors">About</a>
                    <a href="#" className="hover:text-white transition-colors">Whitepaper</a>
                </div>

                {/* Nav Actions */}
                <div className="flex items-center gap-2 pl-4 border-l border-white/10">
                    <button className="px-6 py-2.5 text-sm font-medium text-white border border-white/10 rounded-full hover:bg-white/10 transition-colors">
                        Register
                    </button>
                    <button className="px-6 py-2.5 text-sm font-medium text-black bg-white rounded-full hover:bg-gray-200 transition-colors">
                        Login
                    </button>
                </div>
            </nav>

            {/* Floating Help Button */}
            <button className="fixed bottom-6 right-6 z-50 bg-[#2b3a5c] hover:bg-[#374b7a] text-gray-200 text-sm font-medium px-6 py-4 rounded-xl shadow-2xl transition-colors border border-blue-400/10 hidden md:block">
                Need Help?
            </button>

        </div>
    );
}