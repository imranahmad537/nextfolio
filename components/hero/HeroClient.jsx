// "use client";
// import React, { useState, useEffect, useRef } from "react";
// import { ArrowRight, Copy, Check } from "lucide-react";
// import { motion } from "framer-motion";

// const WavyDots = () => {
//     const canvasRef = useRef(null);

//     useEffect(() => {
//         const canvas = canvasRef.current;
//         if (!canvas) return;
//         const ctx = canvas.getContext("2d");
//         let animationFrameId;

//         const resize = () => {
//             canvas.width = window.innerWidth;
//             canvas.height = window.innerHeight;
//         };

//         window.addEventListener("resize", resize);
//         resize();

//         const dots = [];
//         const spacing = 40; // Slightly more spacing for a cleaner look on white
//         const rows = Math.ceil(canvas.height / spacing) + 10;
//         const cols = Math.ceil(canvas.width / spacing) + 10;

//         for (let i = 0; i < rows; i++) {
//             for (let j = 0; j < cols; j++) {
//                 dots.push({
//                     x: j * spacing,
//                     y: i * spacing,
//                     baseX: j * spacing,
//                     baseY: i * spacing,
//                 });
//             }
//         }

//         let time = 0;
//         const render = () => {
//             time += 0.01;
//             ctx.clearRect(0, 0, canvas.width, canvas.height);

//             dots.forEach((dot, index) => {
//                 // Create complex wave effect
//                 const wave1 = Math.sin(dot.baseX * 0.01 + time) * 25;
//                 const wave2 = Math.cos(dot.baseY * 0.01 + time * 0.5) * 15;
//                 const wave3 = Math.sin((dot.baseX + dot.baseY) * 0.005 + time * 0.8) * 10;

//                 const x = dot.baseX + wave2;
//                 const y = dot.baseY + wave1 + wave3;

//                 // Perspective effect for white background (subtle gray/lime)
//                 const perspective = (wave1 + wave2 + wave3) / 50;
//                 const dotSize = 0.8 + (perspective + 1) * 0.6;
//                 const dotOpacity = 0.03 + (perspective + 1) * 0.05;

//                 // Draw dot
//                 ctx.beginPath();
//                 ctx.arc(x, y, dotSize, 0, Math.PI * 2);
//                 // Using a mix of gray and lime for the "website color scheme" feel on white
//                 ctx.fillStyle = `rgba(150, 180, 50, ${dotOpacity * 1.5})`;
//                 ctx.fill();
//             });

//             animationFrameId = requestAnimationFrame(render);
//         };

//         render();

//         return () => {
//             window.removeEventListener("resize", resize);
//             cancelAnimationFrame(animationFrameId);
//         };
//     }, []);

//     return (
//         <canvas
//             ref={canvasRef}
//             className="absolute inset-0 w-full h-full pointer-events-none opacity-60"
//         />
//     );
// };

// const HeroClient = () => {
//     const [copied, setCopied] = useState(false);
//     const command = "npx prisma@latest init --db";

//     const logos = [
//         "/string.jfif",
//         "/navttc2.PNG",
//         "/smit.png",
//         "/certiport.webp",
//         "/nccs.png",
//         "/pseb.jpeg",
//         "/pearson.svg",
//         "/pm.png",
//         "/certnexus.png",
//         "/fgc.jpg",
//         "/kpitb3.jpeg"
//     ];

//     const handleCopy = () => {
//         navigator.clipboard.writeText(command);
//         setCopied(true);
//         setTimeout(() => setCopied(false), 3000);
//     };

//     return (
//         <>
//             <style>
//                 {`
//           @keyframes marqueeScroll {
//             0% { transform: translateX(0%); }
//             100% { transform: translateX(-50%); }
//           }
//           .animate-marquee {
//             display: flex;
//             width: max-content;
//             animation: marqueeScroll 30s linear infinite;
//           }
//           .animate-marquee:hover {
//             animation-play-state: paused;
//           }
//         `}
//             </style>

//             <div className="min-h-screen relative bg-white font-poppins overflow-x-hidden">

//                 {/* Wavy Background Pattern */}
//                 <div className="absolute inset-0 z-0 overflow-hidden">
//                     <WavyDots />
//                     {/* Subtle radial mask to keep center clear */}
//                     <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(255,255,255,0.8),transparent_100%)]" />
//                 </div>

//                 <div className="flex flex-col items-center pt-20 text-sm px-4 relative z-10">
//                     {/* Author Info */}
//                     <motion.div
//                         initial={{ opacity: 0, y: 20 }}
//                         animate={{ opacity: 1, y: 0 }}
//                         transition={{ duration: 0.8 }}
//                         className="flex flex-col items-center"
//                     >
//                         <div className="relative mt-6 p-1 rounded-full bg-gradient-to-b from-[#c1f238] to-transparent shadow-lg">
//                             <img
//                                 src="/prpic.jpeg"
//                                 alt="Imran Ahmad"
//                                 className="w-32 h-32 rounded-full object-cover grayscale hover:grayscale-0 transition-all duration-500 border-2 border-white"
//                             />
//                         </div>

//                         <h4 className="text-xl font-bold text-gray-900 mt-4">
//                             Imran Ahmad
//                         </h4>
//                         <p className="text-gray-500 font-medium text-xs mt-1 uppercase tracking-[0.1em]">
//                             <span className="font font-semibold text-gray-500">
//                                 Software Developer{" "}
//                             </span>
//                         </p>
//                     </motion.div>

//                     {/* Main Content - Removed the gradient here */}
//                     <motion.h1
//                         initial={{ opacity: 0, y: 20 }}
//                         animate={{ opacity: 1, y: 0 }}
//                         transition={{ duration: 0.8, delay: 0.2 }}
//                         className="block text-5xl md:text-7xl text-center font-bold text-gray-900 max-w-4xl mt-8 leading-[1.1] tracking-tight"
//                     >
//                         Build. Launch. Scale. <br /> Without the complexity.
//                     </motion.h1>

//                     <motion.p
//                         initial={{ opacity: 0 }}
//                         animate={{ opacity: 1 }}
//                         transition={{ duration: 0.8, delay: 0.4 }}
//                         className="text-slate-600 text-base md:text-lg text-center max-w-xl mt-6"
//                     >
//                         I specialize in building high-performance, scalable web applications
//                         that help businesses ship fast and grow without limits.
//                     </motion.p>

//                     {/* CTA & Code Snippet */}
//                     <motion.div
//                         initial={{ opacity: 0, y: 20 }}
//                         animate={{ opacity: 1, y: 0 }}
//                         transition={{ duration: 0.8, delay: 0.6 }}
//                         className="flex flex-row items-center gap-6 mt-7"
//                     >
//                         <a href="#contact" className="flex items-center gap-2 bg-transparent border border-gray-500 hover:bg-[#c1f238] hover:border-[#c1f238] text-black px-10 py-3 rounded-full transition-all duration-300 group shadow-[0_10px_30px_-10px_rgba(193,242,56,0.7)] hover:scale-105 active:scale-95 cursor-pointer">
//                             <span className="font-bold uppercase tracking-wide text-sm">
//                                 Have a Problem
//                             </span>
//                             <ArrowRight
//                                 size={18}
//                                 className="group-hover:translate-x-1 transition-transform"
//                             />
//                         </a>
//                         <button className="flex items-center gap-2 bg-[#c1f238] hover:bg-gray-100 border border-[#c1f238] hover:border-gray-900 text-gray-900 px-10 py-3 rounded-full transition-all duration-300 group shadow-[0_1px_20px_-5px_rgba(17,24,39,0.15)] hover:scale-105 active:scale-95 cursor-pointer">
//                             <span className="font-bold uppercase tracking-wide text-sm">
//                                 See What I've Built
//                             </span>
//                             <ArrowRight
//                                 size={18}
//                                 className="group-hover:translate-x-1 transition-transform"
//                             />
//                         </button>
//                     </motion.div>

//                     {/* Recognition / Marquee Section */}
//                     <div className="w-full max-w-8xl mx-auto mt-20 mb-16 relative">

//                         {/* Added Heading for Logos */}
//                         <motion.h3
//                             initial={{ opacity: 0 }}
//                             whileInView={{ opacity: 1 }}
//                             viewport={{ once: true }}
//                             className="text-center text-sm font-semibold text-gray-400 uppercase tracking-widest mb-6"
//                         >
//                             Recognitions & Affiliations
//                         </motion.h3>

//                         <div className="relative overflow-hidden w-full">
//                             {/* Fade Gradients */}
//                             <div className="absolute left-0 top-0 h-full w-32 z-10 pointer-events-none bg-gradient-to-r from-white to-transparent" />
//                             <div className="absolute right-0 top-0 h-full w-32 z-10 pointer-events-none bg-gradient-to-l from-white to-transparent" />

//                             <div className="animate-marquee gap-29 py-6">
//                                 {[...logos, ...logos].map((logo, index) => (
//                                     <div
//                                         key={index}
//                                         className="flex-shrink-0 w-42 md:w-40 flex items-center justify-center grayscale opacity-80 hover:grayscale-0 hover:opacity-100 transition-all duration-500 hover:drop-shadow-[0_0_10px_rgba(193,242,56,0.5)]"
//                                     >
//                                         <img
//                                             src={logo}
//                                             alt={`logo-${index}`}
//                                             className="h-15 md:h-30 w-auto object-contain"
//                                         />
//                                     </div>
//                                 ))}
//                             </div>
//                         </div>
//                     </div>
//                 </div>
//             </div>
//         </>
//     );
// };

// export default HeroClient;



// ---------------------------------------------------------------------
// "use client";
// import React from "react";
// import { ArrowRight } from "lucide-react";
// import { motion } from "framer-motion";

// const HeroClient = () => {
// const logos = [
//     "/string.jfif",
//     "/navttc2.PNG",
//     "/smit.png",
//     "/certiport.webp",
//     "/nccs.png",
//     "/pseb.jpeg",
//     "/pearson.svg",
//     "/pm.png",
//     "/certnexus.png",
//     "/fgc.jpg",
//     "/kpitb3.jpeg"
// ];

//     return (
//         <>
//             <style>
//                 {`
//           @keyframes marqueeScroll {
//             0% { transform: translateX(0%); }
//             100% { transform: translateX(-50%); }
//           }
//           .animate-marquee {
//             display: flex;
//             width: max-content;
//             animation: marqueeScroll 40s linear infinite;
//           }
//           .animate-marquee:hover {
//             animation-play-state: paused;
//           }
//         `}
//             </style>

//             {/* Light, warm off-white background matching the screenshot */}
//             <div className="min-h-screen relative bg-[#f5f7f0] font-poppins overflow-x-hidden text-neutral-900">

//                 {/* Vibrant Mesh Glow Background Effect */}
//                 <div className="absolute inset-0 z-0 overflow-hidden pointer-events-none flex items-center justify-center">
//                     {/* Core vibrant green aura */}
//                     <div className="absolute w-[130%] md:w-[90%] max-w-[1100px] h-[70%] bg-gradient-to-tr from-[#4ade80] via-[#ccff33] to-[#fef08a] opacity-65 blur-[90px] md:blur-[130px] rounded-full transform -translate-y-12" />
//                     {/* Secondary soft ambient glow expansion */}
//                     <div className="absolute w-[100%] h-[80%] bg-[radial-gradient(circle,rgba(245,247,240,0)_40%,rgba(245,247,240,1)_100%)]" />
//                 </div>

//                 <div className="flex flex-col items-center pt-16 text-sm px-4 relative z-10">

//                     {/* Author Info */}
//                     <motion.div
//                         initial={{ opacity: 0, y: 15 }}
//                         animate={{ opacity: 1, y: 0 }}
//                         transition={{ duration: 0.8 }}
//                         className="flex flex-col items-center z-20 mb-4"
//                     >
//                         <div className="relative p-1 rounded-full bg-white/60 shadow-md backdrop-blur-sm">
//                             <img
//                                 src="/prpic.jpeg"
//                                 alt="Imran Ahmad"
//                                 className="w-24 h-24 rounded-full object-cover grayscale hover:grayscale-0 transition-all duration-500 border border-white"
//                             />
//                         </div>

//                         <h4 className="text-lg font-bold text-neutral-900 mt-3 tracking-tight">
//                             Imran Ahmad
//                         </h4>
//                         <p className="text-neutral-500 font-semibold text-[10px] mt-0.5 uppercase tracking-[0.2em]">
//                             Software Developer
//                         </p>
//                     </motion.div>

//                     {/* Main Card Container with the Sleek White Outline from your screenshot */}
//                     <motion.div
//                         initial={{ opacity: 0, scale: 0.98 }}
//                         animate={{ opacity: 1, scale: 1 }}
//                         transition={{ duration: 0.8, delay: 0.1 }}
//                         className="w-full max-w-5xl  p-8 md:p-16 flex flex-col items-center text-center "
//                     >
//                         {/* Main Heading */}
//                         <h1 className="block text-4xl sm:text-5xl md:text-7xl font-bold text-neutral-900 max-w-4xl leading-[1.1] tracking-tight">
//                             Build. Launch. Scale. <br className="hidden sm:inline" /> Without the complexity.
//                         </h1>

//                         {/* Subtitle */}
//                         <p className="text-neutral-700 text-sm md:text-base max-w-xl mt-6 leading-relaxed">
//                             I specialize in building high-performance, scalable web applications
//                             that help businesses ship fast and grow without limits.
//                         </p>

//                         {/* CTA Buttons - Styled perfectly after the reference design */}
//                         <div className="flex flex-col sm:flex-row items-center gap-4 mt-8 w-full sm:w-auto">
//                             {/* Black Pill Button */}
//                             <button className="w-full sm:w-auto flex items-center justify-center gap-2 bg-neutral-950 hover:bg-neutral-800 text-white px-8 py-3.5 rounded-full transition-all duration-300 font-semibold tracking-wide text-xs group shadow-lg active:scale-98 cursor-pointer">
//                                 <span>See What I've Built</span>
//                                 <ArrowRight
//                                     size={14}
//                                     className="group-hover:translate-x-1 transition-transform"
//                                 />
//                             </button>

//                             {/* White Pill Button */}
//                             <a href="#contact" className="w-full sm:w-auto flex items-center justify-center gap-2 bg-white hover:bg-neutral-50 text-neutral-950 border border-neutral-200/80 px-8 py-3.5 rounded-full transition-all duration-300 font-semibold tracking-wide text-xs group shadow-sm active:scale-98 cursor-pointer">
//                                 <span>Have a Problem</span>
//                                 <ArrowRight
//                                     size={14}
//                                     className="group-hover:translate-x-1 transition-transform"
//                                 />
//                             </a>
//                         </div>
//                     </motion.div>

// {/* Recognition / Marquee Section */}
// <div className="w-full max-w-7xl mx-auto mt-20 mb-12 relative">
//     <motion.h3
//         initial={{ opacity: 0 }}
//         whileInView={{ opacity: 1 }}
//         viewport={{ once: true }}
//         className="text-center text-xs font-bold text-neutral-400 uppercase tracking-[0.2em] mb-6"
//     >
//         Recognitions & Affiliations
//     </motion.h3>

//     <div className="relative overflow-hidden w-full">
//         {/* Fade Gradients matching the off-white background */}
//         <div className="absolute left-0 top-0 h-full w-24 md:w-40 z-10 pointer-events-none bg-gradient-to-r from-[#f5f7f0] to-transparent" />
//         <div className="absolute right-0 top-0 h-full w-24 md:w-40 z-10 pointer-events-none bg-gradient-to-l from-[#f5f7f0] to-transparent" />

//         <div className="animate-marquee gap-20 py-2 items-center">
//             {[...logos, ...logos].map((logo, index) => (
//                 <div
//                     key={index}
//                     className="flex-shrink-0 w-32 md:w-40 flex items-center justify-center grayscale opacity-65 hover:grayscale-0 hover:opacity-100 transition-all duration-500"
//                 >
//                     <img
//                         src={logo}
//                         alt={`logo-${index}`}
//                         className="h-10 md:h-14 w-auto object-contain mix-blend-multiply"
//                     />
//                 </div>
//             ))}
//         </div>
//     </div>
// </div>

//                 </div>
//             </div>
//         </>
//     );
// };

// export default HeroClient;

"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";

const Hero = () => {
    return (
        <div className="bg-black min-h-[100dvh] m-1.5 sm:m-2 rounded-xl flex flex-col font-['Poppins']">
            {/* Navbar: Matches image_38179e.png style */}
            <nav className="w-full px-4 sm:px-8 py-6 sm:py-8 flex items-center justify-between text-white">
                <div className="text-2xl font-bold">m</div>
                {/* <div className="text-sm opacity-80 hidden md:block">
                    Software Developer & <br /> Digital Engineering Studio
                </div> */}
                <div className="flex items-center gap-4 sm:gap-6">
                    <button className="px-4 sm:px-5 py-2 rounded-full border border-white/20 hover:border-white transition-all text-xs sm:text-sm">
                        Let&apos;s talk
                    </button>
                    <button className="text-xs sm:text-sm uppercase tracking-widest">Menu</button>
                </div>
            </nav>

            {/* Hero Content: Build Launch Scale */}
            <main className="flex-1 flex flex-col items-center justify-center px-4 sm:px-6 md:px-10 text-center">
                <motion.h1
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="text-white text-3xl sm:text-5xl md:text-6xl lg:text-7xl font-bold max-w-7xl leading-tight"
                >
                    {/* <span className="text-[#D4FF59]">Build<span className="text-white">.</span></span>{' '}
                    <span className="text-[#D4FF59]"> Launch<span className="text-white">.</span></span>
                    <span className="text-[#D4FF59]"> Scale<span className="text-white">.</span></span>
                    <br />
                    Without the complexity */}

                    <span className="text-[#D4FF59]">People</span> Notices{" "}
                    <span className="text-[#D4FF59]">Results</span>, <br />They <span className="text-[#D4FF59]">Never</span> Notices{" "}
                    <span className="text-[#D4FF59]">the System</span> Behind Them{" "}


                </motion.h1>

                <p className="text-gray-400 mt-5 sm:mt-8 text-sm sm:text-base md:text-lg max-w-2xl">
                    Your website. Your customers. Your operations. Your growth. We bring them together.                </p>
                {/* Every Business Has a Problem. The Right System Makes It Disappear. */}
                {/* Building the systems that help businesses attract customers, stay organized, and scale with confidence.                </p> */}
                {/* <div className="flex gap-4 mt-10">
                    <button className="bg-[#D4FF59] text-black px-8 py-4 rounded-full font-bold hover:scale-105 transition-transform">
                        See What I've Built →
                    </button>
                    <button className="border border-white/20 text-white px-8 py-4 rounded-full font-medium hover:bg-white/10 transition-colors">
                        Have a Problem →
                    </button>
                </div> */}
            </main>

            {/* Footer Scroll Indicator */}
            {/* <div className="px-8 py-6 text-white text-xs flex justify-between items-center opacity-50">
                <span>scroll down</span>
                <div className="w-32 h-[1px] bg-white"></div>
                <span>0%</span>
            </div> */}
        </div>
    );
};

export default Hero;