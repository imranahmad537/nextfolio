// // "use client"
// // import React, { useState } from 'react';
// // import { ArrowUpRight, ShieldCheck, Plus, Minus, ExternalLink } from 'lucide-react';
// // import { motion, AnimatePresence } from 'framer-motion';

// // export default function Certifications() {
// //     const [openIndex, setOpenIndex] = useState(0);

// //     const certs = [
// //         {
// //             title: "Full Stack MEAN/MERN",
// //             org: "NAVTTC",
// //             year: "2023",
// //             tags: ["MongoDB", "Express", "React", "Node.js"],
// //             image: "/fgc.jpg" // Replace with actual paths
// //         },
// //         {
// //             title: "Ethical Hacking",
// //             org: "NCCS",
// //             year: "2024",
// //             tags: ["Penetration Testing", "Web Security", "Network"],
// //             image: "/fgc1.png"
// //         },
// //         {
// //             title: "IT Specialist (JS)",
// //             org: "Certiport",
// //             year: "2024",
// //             tags: ["JavaScript", "Logic", "Data Structures"],
// //             image: "/cert4.jpg"
// //         },
// //         {
// //             title: "Web & Mobile App Dev",
// //             org: "SMIT",
// //             year: "2023",
// //             tags: ["React Native", "Firebase", "Cross-Platform"],
// //             image: "/cert2.jpg"
// //         },
// //         {
// //             title: "TechSpark Lead",
// //             org: "Forward Girls",
// //             year: "2024",
// //             tags: ["Leadership", "Community Building"],
// //             image: "/cert5.jpg"
// //         }
// //     ];

// //     return (
// //         <section className="px-6 md:px-16 max-w-[1900px] mx-auto mb-2 py-32 border-t border-gray-100 bg-white">
// //             <div className="flex flex-col lg:flex-row gap-16 items-start">

// //                 {/* Left Side: Exactly matches the Reviews section */}
// //                 <div className="lg:w-1/3 flex flex-col items-start min-w-[300px] z-20 bg-white pr-8 lg:sticky lg:top-32">
// //                     <div className="flex items-center gap-2 text-black text-sm mb-4">
// //                         <ShieldCheck size={20} className="text-[#c1f238] fill-black" />
// //                         <span className="text-gray-500 text-xs font-bold uppercase tracking-widest">
// //                             Verified Credentials
// //                         </span>
// //                     </div>
// //                     <h2 className="text-4xl md:text-5xl font-medium tracking-tight leading-[1.1] mb-8">
// //                         I win global certifications and get recognised for my expertise
// //                     </h2>
// //                     <button className="bg-[#c1f238] hover:bg-[#b0e025] transition-colors text-black px-6 py-2.5 rounded-full flex items-center gap-2 font-bold text-sm shadow-[2px_2px_0_0_#000]">
// //                         Verify on LinkedIn <ArrowUpRight size={18} />
// //                     </button>
// //                 </div>

// //                 {/* Right Side: Enhanced Minimalist Ledger */}
// //                 <div className="lg:w-2/3 w-full">
// //                     {/* Architectural Top Line */}
// //                     <div className="h-[2px] w-full bg-black mb-2" />

// //                     <div>
// //                         {certs.map((cert, idx) => {
// //                             const isOpen = openIndex === idx;

// //                             return (
// //                                 <div
// //                                     key={idx}
// //                                     className="border-b border-gray-200 overflow-hidden group/row"
// //                                 >
// //                                     {/* Accordion Header */}
// //                                     <button
// //                                         onClick={() => setOpenIndex(isOpen ? null : idx)}
// //                                         className="w-full py-8 flex items-center justify-between group text-left hover:bg-gray-50 transition-all duration-300 px-4 -mx-4 rounded-xl"
// //                                     >
// //                                         <div className="flex items-center gap-6 md:gap-12">
// //                                             {/* Numbering */}
// //                                             <span className={`font-mono text-sm transition-colors duration-300 w-6 ${isOpen ? 'text-[#a2cc2f] font-bold' : 'text-gray-400'}`}>
// //                                                 0{idx + 1}
// //                                             </span>

// //                                             {/* Title with Kinetic Hover */}
// //                                             <h3 className={`text-2xl md:text-4xl font-medium tracking-tight transition-all duration-500 transform group-hover:translate-x-2 ${isOpen ? 'text-black translate-x-2' : 'text-gray-500'}`}>
// //                                                 {cert.title}
// //                                             </h3>
// //                                         </div>

// //                                         <div className="flex items-center gap-6">
// //                                             {/* Issuer Tag */}
// //                                             <span className="hidden md:block font-mono text-xs uppercase tracking-widest text-gray-500 bg-white border border-gray-200 px-3 py-1.5 rounded-full shadow-sm">
// //                                                 {cert.org}
// //                                             </span>

// //                                             {/* Animated Plus/Minus Button */}
// //                                             <div className={`w-12 h-12 rounded-full flex items-center justify-center transition-all duration-500 border ${isOpen ? 'bg-[#c1f238] border-[#c1f238] rotate-180' : 'bg-white border-gray-200 group-hover:border-black group-hover:bg-gray-50'}`}>
// //                                                 {isOpen ? <Minus size={20} className="text-black" /> : <Plus size={20} className="text-black" />}
// //                                             </div>
// //                                         </div>
// //                                     </button>

// //                                     {/* Accordion Body (Framer Motion Reveal) */}
// //                                     <AnimatePresence>
// //                                         {isOpen && (
// //                                             <motion.div
// //                                                 initial={{ height: 0, opacity: 0 }}
// //                                                 animate={{ height: "auto", opacity: 1 }}
// //                                                 exit={{ height: 0, opacity: 0 }}
// //                                                 transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
// //                                             >
// //                                                 <div className="pb-10 pt-2 px-4 -mx-4 md:pl-[84px] md:pr-4">

// //                                                     {/* The Certificate Frame */}
// //                                                     <motion.div
// //                                                         initial={{ y: 20, scale: 0.98 }}
// //                                                         animate={{ y: 0, scale: 1 }}
// //                                                         transition={{ duration: 0.5, delay: 0.1, ease: "easeOut" }}
// //                                                         className="bg-[#f8f9fa] rounded-3xl p-4 md:p-6 border border-gray-200 shadow-[inset_0_2px_10px_rgba(0,0,0,0.02)] group/img relative cursor-pointer"
// //                                                     >
// //                                                         <img
// //                                                             src={cert.image}
// //                                                             alt={cert.title}
// //                                                             className="w-full max-h-[500px] object-cover md:object-contain rounded-xl shadow-sm bg-white"
// //                                                         />

// //                                                         {/* Floating Overlay on Image Hover */}
// //                                                         <div className="absolute inset-0 bg-black/5 opacity-0 group-hover/img:opacity-100 transition-opacity rounded-3xl flex items-center justify-center">
// //                                                             <div className="bg-white text-black px-4 py-2 rounded-full text-xs font-bold uppercase tracking-wider flex items-center gap-2 shadow-xl transform translate-y-2 group-hover/img:translate-y-0 transition-transform">
// //                                                                 <ExternalLink size={14} /> Enlarge Document
// //                                                             </div>
// //                                                         </div>
// //                                                     </motion.div>

// //                                                     {/* Minimalist Metadata Footer */}
// //                                                     <motion.div
// //                                                         initial={{ opacity: 0 }}
// //                                                         animate={{ opacity: 1 }}
// //                                                         transition={{ duration: 0.4, delay: 0.2 }}
// //                                                         className="flex flex-wrap items-center justify-between gap-4 mt-6 px-2"
// //                                                     >
// //                                                         <div className="flex flex-wrap gap-2">
// //                                                             {cert.tags.map(tag => (
// //                                                                 <span key={tag} className="text-[11px] font-mono text-gray-500 bg-gray-100 px-2.5 py-1 rounded-md">
// //                                                                     {tag}
// //                                                                 </span>
// //                                                             ))}
// //                                                         </div>
// //                                                         <span className="font-mono text-xs text-gray-400">
// //                                                             Class of {cert.year}
// //                                                         </span>
// //                                                     </motion.div>

// //                                                 </div>
// //                                             </motion.div>
// //                                         )}
// //                                     </AnimatePresence>
// //                                 </div>
// //                             );
// //                         })}
// //                     </div>
// //                 </div>

// //             </div>
// //         </section>
// //     );
// // }

// // "use client"
// // import React, { useState } from 'react';
// // import { ArrowUpRight, ShieldCheck, ChevronDown } from 'lucide-react';
// // import { motion, AnimatePresence } from 'framer-motion';

// // export default function Certifications() {
// //     const [openIndex, setOpenIndex] = useState(0); // Opens the first one by default

// //     const certs = [
// //         {
// //             title: "Full Stack MEAN/MERN",
// //             org: "NAVTTC",
// //             image: "/fgc.jpg" // Replace with actual paths
// //         },
// //         {
// //             title: "Ethical Hacking",
// //             org: "NCCS",
// //             image: "/fgc1.png"
// //         },
// //         {
// //             title: "IT Specialist (JS)",
// //             org: "Certiport",
// //             image: "/cert4.jpg"
// //         },
// //         {
// //             title: "Web & Mobile App Dev",
// //             org: "SMIT",
// //             image: "/cert2.jpg"
// //         },
// //         {
// //             title: "TechSpark Lead",
// //             org: "Forward Girls",
// //             image: "/cert5.jpg"
// //         }
// //     ];

// //     return (
// //         <section className="px-6 md:px-16 max-w-[1900px] mx-auto mb-2 py-32 border-t border-gray-100 bg-white">
// //             <div className="flex flex-col lg:flex-row gap-16 items-start">

// //                 {/* EXACT MATCH: Left Side from your Reviews section */}
// //                 <div className="lg:w-1/3 flex flex-col items-start min-w-[300px] z-20 bg-white pr-8 lg:sticky lg:top-32">
// //                     <div className="flex items-center gap-2 text-black text-sm mb-4">
// //                         <ShieldCheck size={20} className="text-[#c1f238] fill-black" />
// //                         <span className="text-gray-500 text-xs font-bold uppercase tracking-widest">
// //                             Verified Credentials
// //                         </span>
// //                     </div>
// //                     <h2 className="text-4xl md:text-5xl font-medium tracking-tight leading-[1.1] mb-8">
// //                         I win global certifications and get recognised for my expertise
// //                     </h2>
// //                     <button className="bg-[#c1f238] hover:bg-[#b0e025] transition-colors text-black px-6 py-2.5 rounded-full flex items-center gap-2 font-bold text-sm shadow-[2px_2px_0_0_#000]">
// //                         Verify on LinkedIn <ArrowUpRight size={18} />
// //                     </button>
// //                 </div>

// //                 {/* Right Side: Minimalist Accordion Ledger */}
// //                 <div className="lg:w-2/3 w-full">
// //                     <div className="border-t-2 border-black">
// //                         {certs.map((cert, idx) => (
// //                             <div
// //                                 key={idx}
// //                                 className="border-b border-gray-200 overflow-hidden"
// //                             >
// //                                 {/* Accordion Header (Clickable Row) */}
// //                                 <button
// //                                     onClick={() => setOpenIndex(openIndex === idx ? null : idx)}
// //                                     className="w-full py-8 flex items-center justify-between group text-left hover:bg-gray-50 transition-colors px-4 -mx-4 rounded-xl"
// //                                 >
// //                                     <div className="flex flex-col md:flex-row md:items-center gap-2 md:gap-12">
// //                                         <span className="font-mono text-sm text-gray-400 w-8">
// //                                             0{idx + 1}
// //                                         </span>
// //                                         <h3 className={`text-2xl md:text-3xl font-medium tracking-tight transition-colors ${openIndex === idx ? 'text-black' : 'text-gray-600 group-hover:text-black'}`}>
// //                                             {cert.title}
// //                                         </h3>
// //                                     </div>

// //                                     <div className="flex items-center gap-6">
// //                                         <span className="hidden md:block font-mono text-xs uppercase tracking-widest text-gray-500 bg-gray-100 px-3 py-1 rounded-full">
// //                                             {cert.org}
// //                                         </span>
// //                                         <div className={`w-10 h-10 rounded-full flex items-center justify-center transition-transform duration-300 ${openIndex === idx ? 'bg-[#c1f238] rotate-180' : 'bg-gray-100 group-hover:bg-[#c1f238]'}`}>
// //                                             <ChevronDown size={20} className="text-black" />
// //                                         </div>
// //                                     </div>
// //                                 </button>

// //                                 {/* Accordion Body (Image Reveal) */}
// //                                 <AnimatePresence>
// //                                     {openIndex === idx && (
// //                                         <motion.div
// //                                             initial={{ height: 0, opacity: 0 }}
// //                                             animate={{ height: "auto", opacity: 1 }}
// //                                             exit={{ height: 0, opacity: 0 }}
// //                                             transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
// //                                         >
// //                                             <div className="pb-10 pt-2 px-4 -mx-4 md:pl-20">
// //                                                 <div className="bg-gray-50 rounded-2xl p-4 border border-gray-100 shadow-inner">
// //                                                     <img
// //                                                         src={cert.image}
// //                                                         alt={cert.title}
// //                                                         className="w-full max-h-[500px] object-contain rounded-xl"
// //                                                     />
// //                                                 </div>
// //                                             </div>
// //                                         </motion.div>
// //                                     )}
// //                                 </AnimatePresence>
// //                             </div>
// //                         ))}
// //                     </div>
// //                 </div>

// //             </div>
// //         </section>
// //     );
// // }


// // import React from 'react';
// // import { ArrowUpRight, ShieldCheck } from 'lucide-react';

// // export default function Certifications() {
// //     const certs = [
// //         {
// //             title: "Full Stack MEAN/MERN",
// //             org: "NAVTTC",
// //             image: "/fgc.jpg" // Replace with your actual image paths
// //         },
// //         {
// //             title: "Ethical Hacking",
// //             org: "NCCS",
// //             image: "/fgc1.png"
// //         },
// //         {
// //             title: "IT Specialist (JS)",
// //             org: "Certiport",
// //             image: "/cert4.jpg"
// //         },
// //         {
// //             title: "Web & Mobile App Dev",
// //             org: "SMIT",
// //             image: "/cert2.jpg"
// //         },
// //         {
// //             title: "TechSpark Lead",
// //             org: "Forward Girls",
// //             image: "/cert5.jpg"
// //         }
// //     ];

// //     return (
// //         <section className="px-6 md:px-16 max-w-[1900px] mx-auto mb-2 overflow-hidden py-32">
// //             <div className="flex flex-col lg:flex-row gap-12 items-start">

// //                 {/* Left Side: Sticky Static Content (Identical to Reviews skeleton) */}
// //                 <div className="lg:w-1/3 flex flex-col items-start min-w-[300px] z-20 bg-white pr-8 lg:sticky lg:top-32">
// //                     <div className="flex items-center gap-2 text-black text-sm mb-4">
// //                         <ShieldCheck size={20} className="text-[#c1f238] fill-black" />
// //                         <span className="text-gray-500 text-xs font-bold uppercase tracking-widest">
// //                             Verified Credentials
// //                         </span>
// //                     </div>
// //                     <h2 className="text-4xl md:text-5xl font-medium tracking-tight leading-[1.1] mb-8">
// //                         I win global certifications and get recognised for my expertise
// //                     </h2>
// //                     <button className="bg-[#c1f238] hover:bg-[#b0e025] transition-colors text-black px-6 py-2.5 rounded-full flex items-center gap-2 font-bold text-sm shadow-[2px_2px_0_0_#000]">
// //                         View all Certificates <ArrowUpRight size={18} />
// //                     </button>
// //                 </div>

// //                 {/* Right Side: Bento Grid Gallery (No Carousel, No Blog Text) */}
// //                 <div className="lg:w-2/3 w-full">
// //                     <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
// //                         {certs.map((cert, idx) => (
// //                             <div
// //                                 key={idx}
// //                                 // Make the first certificate span the full width of the grid for a dynamic "Bento" look
// //                                 className={`bg-[#f5f5f5] p-4 rounded-[2rem] flex flex-col group cursor-pointer transition-all duration-300 hover:shadow-xl hover:-translate-y-1 ${idx === 0 ? 'md:col-span-2' : 'col-span-1'}`}
// //                             >
// //                                 {/* Image Container (Takes up most of the card) */}
// //                                 <div className={`w-full overflow-hidden rounded-[1.5rem] bg-white relative ${idx === 0 ? 'h-[300px] md:h-[400px]' : 'h-[250px]'}`}>
// //                                     <img
// //                                         src={cert.image}
// //                                         alt={cert.title}
// //                                         className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-700 group-hover:scale-105"
// //                                     />

// //                                     {/* Hover Overlay Button */}
// //                                     <div className="absolute inset-0 bg-black/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
// //                                         <div className="bg-white text-black px-6 py-2 rounded-full font-bold text-sm flex items-center gap-2 transform translate-y-4 group-hover:translate-y-0 transition-transform">
// //                                             Expand <ArrowUpRight size={16} />
// //                                         </div>
// //                                     </div>
// //                                 </div>

// //                                 {/* Bottom Details (Minimalist, No Paragraphs) */}
// //                                 <div className="flex items-center justify-between mt-6 px-4 pb-2">
// //                                     <div>
// //                                         <h3 className="text-xl md:text-2xl font-bold tracking-tight text-black mb-1">
// //                                             {cert.title}
// //                                         </h3>
// //                                         <p className="text-sm font-mono text-gray-500 uppercase tracking-widest">
// //                                             ISSUED BY {cert.org}
// //                                         </p>
// //                                     </div>
// //                                     <div className="w-10 h-10 rounded-full bg-[#c1f238] flex items-center justify-center text-black font-bold border border-black/10 opacity-0 group-hover:opacity-100 transition-opacity">
// //                                         <ArrowUpRight size={20} />
// //                                     </div>
// //                                 </div>
// //                             </div>
// //                         ))}
// //                     </div>
// //                 </div>

// //             </div>
// //         </section>
// //     );
// // }

// // "use client"
// // import React from 'react';
// // import { motion } from 'framer-motion';
// // import { ArrowRight, Code2, ShieldAlert, Cpu, Fingerprint, Award, ExternalLink } from 'lucide-react';

// // const certs = [
// //     {
// //         id: "01",
// //         title: "MERN Stack Development",
// //         org: "NAVTTC",
// //         image: "/fgc.jpg",
// //         icon: <Code2 size={20} />,
// //         desc: "Specialized in full-stack engineering, focusing on scalable MongoDB architectures and React interfaces."
// //     },
// //     {
// //         id: "02",
// //         title: "Ethical Hacking & Security",
// //         org: "NCCS",
// //         image: "/fgc1.png",
// //         icon: <ShieldAlert size={20} />,
// //         desc: "Certified in network penetration testing, web application security, and digital forensics."
// //     },
// //     {
// //         id: "03",
// //         title: "IT Specialist (JS)",
// //         org: "Certiport / Pearson",
// //         image: "/cert4.jpg",
// //         icon: <Cpu size={20} />,
// //         desc: "Professional validation of JavaScript core logic, data structures, and functional programming."
// //     },
// //     {
// //         id: "04",
// //         title: "Web & Mobile App Dev",
// //         org: "SMIT",
// //         image: "/cert2.jpg",
// //         icon: <Fingerprint size={20} />,
// //         desc: "Cross-platform mobile engineering utilizing React Native and cloud-integrated Firebase systems."
// //     },
// //     {
// //         id: "05",
// //         title: "TechSpark Lead",
// //         org: "Forward Girls College",
// //         image: "/cert5.jpg",
// //         icon: <Award size={20} />,
// //         desc: "Leadership and management of technical community initiatives and advanced lead development."
// //     }
// // ];

// // export default function WideModernCertifications() {
// //     return (
// //         <section className="bg-white min-h-screen flex flex-col md:flex-row overflow-x-hidden">

// //             {/* Sticky Brand Sidebar */}
// //             <div className="w-full md:w-[350px] lg:w-[450px] bg-[#c1f238] md:h-screen sticky top-0 p-8 md:p-16 flex flex-col justify-between z-20">
// //                 <div>
// //                     <div className="flex items-center gap-2 mb-12">
// //                         <span className="w-10 h-[2px] bg-black"></span>
// //                         <span className="font-mono text-xs font-bold uppercase tracking-widest">Archive 2026</span>
// //                     </div>
// //                     <h2 className="text-5xl lg:text-7xl font-black tracking-tighter leading-[0.9] text-black">
// //                         VERIFIED <br /> SKILLS<span className="opacity-30">.</span>
// //                     </h2>
// //                 </div>

// //                 <div className="mt-12 md:mt-0">
// //                     <p className="text-black font-medium max-w-[240px] leading-relaxed mb-8">
// //                         Global certifications and technical honors recognized by industry-leading institutions.
// //                     </p>
// //                     <div className="flex items-center gap-4 group cursor-pointer">
// //                         <div className="w-12 h-12 rounded-full border-2 border-black flex items-center justify-center group-hover:bg-black group-hover:text-[#c1f238] transition-all duration-300">
// //                             <ArrowRight size={20} />
// //                         </div>
// //                         <span className="font-bold text-sm uppercase tracking-tighter">Scroll to explore</span>
// //                     </div>
// //                 </div>
// //             </div>

// //             {/* Wide Scrollable Content */}
// //             <div className="flex-1 bg-white">
// //                 {certs.map((cert, index) => (
// //                     <div
// //                         key={index}
// //                         className="min-h-screen flex items-center justify-center p-6 md:p-20 border-b border-gray-100"
// //                     >
// //                         <div className="w-full max-w-[1100px]">
// //                             {/* Certification Metadata */}
// //                             <div className="flex flex-col md:flex-row md:items-end justify-between mb-8 gap-4">
// //                                 <div className="flex gap-6 items-start">
// //                                     <span className="font-mono text-xl text-gray-300 font-bold">{cert.id}</span>
// //                                     <div>
// //                                         <div className="flex items-center gap-2 text-[#c1f238] bg-black px-3 py-1 rounded-full w-fit mb-4">
// //                                             {cert.icon}
// //                                             <span className="text-[10px] font-bold uppercase tracking-widest">{cert.org}</span>
// //                                         </div>
// //                                         <h3 className="text-4xl md:text-6xl font-bold tracking-tighter text-black leading-none">
// //                                             {cert.title}
// //                                         </h3>
// //                                     </div>
// //                                 </div>
// //                                 <p className="text-gray-500 max-w-xs text-sm font-medium leading-relaxed">
// //                                     {cert.desc}
// //                                 </p>
// //                             </div>

// //                             {/* Extra-Wide Image Preview */}
// //                             <motion.div
// //                                 initial={{ clipPath: 'inset(0 100% 0 0)' }}
// //                                 whileInView={{ clipPath: 'inset(0 0% 0 0)' }}
// //                                 transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
// //                                 viewport={{ once: true }}
// //                                 className="relative aspect-[16/9] md:aspect-[21/9] w-full rounded-2xl overflow-hidden bg-gray-100 group shadow-2xl"
// //                             >
// //                                 <img
// //                                     src={cert.image}
// //                                     className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-105"
// //                                     alt={cert.title}
// //                                 />
// //                                 {/* Hover Overlay */}
// //                                 <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex items-center justify-center">
// //                                     <div className="bg-[#c1f238] text-black px-8 py-3 rounded-full font-bold flex items-center gap-2 transform translate-y-4 group-hover:translate-y-0 transition-transform">
// //                                         View Full Certificate <ExternalLink size={18} />
// //                                     </div>
// //                                 </div>
// //                             </motion.div>
// //                         </div>
// //                     </div>
// //                 ))}

// //                 {/* Closing Section */}
// //                 <div className="h-screen flex items-center justify-center text-center p-6">
// //                     <div>
// //                         <h4 className="text-2xl font-bold mb-4 italic text-gray-400 font-serif">End of Archive</h4>
// //                         <p className="text-gray-900 font-mono text-sm tracking-widest uppercase">Continuous learning in progress...</p>
// //                     </div>
// //                 </div>
// //             </div>
// //         </section>
// //     );
// // }

// // "use client"
// // import React, { useRef } from 'react';
// // import { motion, useScroll, useTransform } from 'framer-motion';
// // import { ArrowRight, Code2, ShieldAlert, Cpu, Fingerprint, Award } from 'lucide-react';

// // const achievements = [
// //     {
// //         id: "01",
// //         title: "MERN Stack",
// //         org: "NAVTTC",
// //         image: "/EH Certificate.jpg",
// //         icon: <Code2 size={40} />,
// //         color: "from-orange-600/20",
// //         desc: "Full-cycle web engineering across the modern JavaScript ecosystem."
// //     },
// //     {
// //         id: "02",
// //         title: "Ethical Hacking",
// //         org: "NCCS",
// //         image: "/EH Certificate.jpg",
// //         icon: <ShieldAlert size={40} />,
// //         color: "from-blue-600/20",
// //         desc: "Advanced network penetration testing and web application security."
// //     },
// //     {
// //         id: "03",
// //         title: "IT Specialist",
// //         org: "Certiport",
// //         image: "/cert4.jpg",
// //         icon: <Cpu size={40} />,
// //         color: "from-yellow-600/20",
// //         desc: "Global industry validation for JavaScript logic and architecture."
// //     },
// //     {
// //         id: "04",
// //         title: "Web & Mobile",
// //         org: "SMIT",
// //         image: "/cert2.jpg",
// //         icon: <Fingerprint size={40} />,
// //         color: "from-emerald-600/20",
// //         desc: "Cross-platform development specializing in React and Firebase."
// //     },
// //     {
// //         id: "05",
// //         title: "TechSpark Lead",
// //         org: "Forward",
// //         image: "/cert5.jpg",
// //         icon: <Award size={40} />,
// //         color: "from-purple-600/20",
// //         desc: "Leading tech communities and spearheading innovation initiatives."
// //     }
// // ];

// // export default function FilmStripCertifications() {
// //     const targetRef = useRef(null);
// //     const { scrollYProgress } = useScroll({
// //         target: targetRef,
// //     });

// //     // Vertical scroll to Horizontal movement
// //     const x = useTransform(scrollYProgress, [0, 1], ["0%", "-80%"]);

// //     return (
// //         <section ref={targetRef} className="relative h-[600vh] bg-[#080808]">
// //             <div className="sticky top-0 flex h-screen items-center overflow-hidden">
// //                 <motion.div style={{ x }} className="flex">

// //                     {/* --- Intro Slide --- */}
// //                     <div className="shrink-0 w-screen h-screen flex items-center px-8 md:px-24">
// //                         <div className="max-w-4xl">
// //                             <motion.span
// //                                 initial={{ opacity: 0 }}
// //                                 whileInView={{ opacity: 1 }}
// //                                 className="text-orange-500 font-mono tracking-[0.5em] uppercase text-sm"
// //                             >
// //                                 Excellence Series
// //                             </motion.span>
// //                             <h2 className="text-7xl md:text-[10rem] font-bold tracking-tighter leading-none mt-4 text-white">
// //                                 THE <br /> <span className="text-neutral-800">PROOF.</span>
// //                             </h2>
// //                             <div className="flex items-center gap-4 mt-8 text-neutral-400">
// //                                 <p className="max-w-xs uppercase text-[10px] tracking-widest leading-loose">
// //                                     Scroll down to explore the archive.
// //                                 </p>
// //                                 <div className="h-[1px] w-24 bg-neutral-800" />
// //                                 <ArrowRight className="animate-pulse" />
// //                             </div>
// //                         </div>
// //                     </div>

// //                     {/* --- Certification Cards --- */}
// //                     {achievements.map((item, index) => (
// //                         <div key={index} className="shrink-0 w-screen h-screen relative flex items-center justify-center border-l border-white/5">
// //                             <div className={`absolute inset-0 bg-gradient-to-r ${item.color} to-transparent opacity-30`} />

// //                             <div className="relative z-10 w-full max-w-[1400px] px-8 flex flex-col md:flex-row items-center gap-12">
// //                                 {/* Image Card */}
// //                                 <div className="relative w-full md:w-1/2 aspect-[4/3] rounded-2xl overflow-hidden shadow-2xl">
// //                                     <img
// //                                         src={item.image}
// //                                         className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-700"
// //                                         alt={item.title}
// //                                     />
// //                                 </div>

// //                                 {/* Text Content */}
// //                                 <div className="w-full md:w-1/2 text-white">
// //                                     <div className="flex items-center gap-4 mb-6">
// //                                         <div className="p-4 bg-white/5 backdrop-blur-md rounded-full border border-white/10 text-orange-500">
// //                                             {item.icon}
// //                                         </div>
// //                                         <div>
// //                                             <p className="text-xs font-mono uppercase tracking-widest text-neutral-500">{item.org}</p>
// //                                             <h3 className="text-4xl md:text-6xl font-bold tracking-tight">{item.title}</h3>
// //                                         </div>
// //                                     </div>
// //                                     <p className="text-neutral-400 text-lg max-w-md leading-relaxed">
// //                                         {item.desc}
// //                                     </p>
// //                                 </div>
// //                             </div>
// //                         </div>
// //                     ))}
// //                 </motion.div>
// //             </div>
// //         </section>
// //     );
// // }


// // "use client"
// // import React, { useState, useRef } from 'react';
// // import { motion, useScroll, useTransform, useSpring } from 'framer-motion';
// // import { Terminal, Shield, Cpu, Globe, Award } from 'lucide-react';

// // const certs = [
// //     { id: 1, title: "MERN Stack", org: "NAVTTC", icon: <Cpu />, pos: "top-[10%] left-[10%]", speed: 0.1, img: "/full Stack Javascript.jpg" },
// //     { id: 2, title: "Ethical Hacking", org: "NCCS", icon: <Shield />, pos: "top-[40%] left-[60%]", speed: 0.3, img: "/cert3.jpg" },
// //     { id: 3, title: "IT Specialist", org: "Certiport", icon: <Terminal />, pos: "top-[70%] left-[15%]", speed: 0.15, img: "/cert4.jpg" },
// //     { id: 4, title: "Mobile Apps", org: "SMIT", icon: <Globe />, pos: "top-[20%] left-[75%]", speed: 0.25, img: "/cert2.jpg" },
// //     { id: 5, title: "TechSpark", org: "Forward", icon: <Award />, pos: "top-[60%] left-[50%]", speed: 0.2, img: "/cert5.jpg" },
// // ];

// // export default function OrbitalCertifications() {
// //     const [active, setActive] = useState(null);
// //     const containerRef = useRef(null);

// //     return (
// //         <section
// //             ref={containerRef}
// //             className="relative h-[120vh] bg-[#020202] text-white overflow-hidden flex items-center justify-center font-sans"
// //         >
// //             {/* Background Grid Pattern */}
// //             <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:40px_40px] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)]" />

// //             {/* Center Fixed Title */}
// //             <div className="relative z-10 text-center pointer-events-none">
// //                 <h2 className="text-[12vw] font-black uppercase tracking-tighter leading-none opacity-10 select-none">
// //                     Credentials
// //                 </h2>
// //             </div>

// //             {/* Floating Certification Nodes */}
// //             {certs.map((cert) => (
// //                 <motion.div
// //                     key={cert.id}
// //                     onMouseEnter={() => setActive(cert)}
// //                     onMouseLeave={() => setActive(null)}
// //                     drag
// //                     dragConstraints={containerRef}
// //                     className={`absolute ${cert.pos} z-20 cursor-grab active:cursor-grabbing`}
// //                     initial={{ opacity: 0, scale: 0.8 }}
// //                     whileInView={{ opacity: 1, scale: 1 }}
// //                     whileHover={{ scale: 1.1, zIndex: 50 }}
// //                 >
// //                     <div className="group relative">
// //                         {/* The Node */}
// //                         <div className="w-16 h-16 md:w-24 md:h-24 bg-white/5 backdrop-blur-xl border border-white/10 rounded-full flex items-center justify-center text-white/50 group-hover:text-orange-500 group-hover:border-orange-500/50 transition-all duration-500 shadow-[0_0_30px_rgba(255,255,255,0.05)]">
// //                             {cert.icon}
// //                         </div>

// //                         {/* Hover Tooltip/Label */}
// //                         <div className="absolute top-full left-1/2 -translate-x-1/2 mt-4 whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none text-center">
// //                             <p className="text-xs font-mono uppercase tracking-[0.2em] text-orange-500">{cert.org}</p>
// //                             <h4 className="text-xl font-bold">{cert.title}</h4>
// //                         </div>

// //                         {/* Floating Mini-Preview Image */}
// //                         <div className="absolute -top-12 -right-12 w-20 h-14 rounded border border-white/20 overflow-hidden opacity-0 group-hover:opacity-100 group-hover:translate-y-2 transition-all duration-500 rotate-12">
// //                             <img src={cert.img} alt="" className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all" />
// //                         </div>
// //                     </div>
// //                 </motion.div>
// //             ))}

// //             {/* Bottom Data Terminal Readout */}
// //             <div className="absolute bottom-12 left-1/2 -translate-x-1/2 w-full max-w-xl px-6">
// //                 <div className="bg-white/5 backdrop-blur-md border border-white/10 p-4 rounded-xl flex items-center justify-between font-mono text-[10px] md:text-xs tracking-wider">
// //                     <div className="flex gap-4">
// //                         <span className="text-orange-500">STATUS: VERIFIED</span>
// //                         <span className="text-gray-500">NODE_ID: {active ? `00${active.id}` : "NULL"}</span>
// //                     </div>
// //                     <div className="text-gray-400 uppercase">
// //                         {active ? active.title : "Hover over a node to decrypt data"}
// //                     </div>
// //                 </div>
// //             </div>

// //             {/* Corner Decorative Elements */}
// //             <div className="absolute top-12 left-12 border-l border-t border-white/20 w-8 h-8" />
// //             <div className="absolute bottom-12 right-12 border-r border-b border-white/20 w-8 h-8" />
// //         </section>
// //     );
// // }


// // "use client"
// // import React, { useState } from 'react';
// // import { motion, AnimatePresence } from 'framer-motion';
// // import { ShieldCheck, Database, Zap, BookOpen, Layers3 } from 'lucide-react';

// // const credentials = [
// //     {
// //         id: "01",
// //         label: "Engineering",
// //         title: "MERN Stack",
// //         issuer: "NAVTTC",
// //         image: "/full Stack Javascript.jpg", // Replace with actual path
// //         icon: <Database size={16} />
// //     },
// //     {
// //         id: "02",
// //         label: "Security",
// //         title: "Ethical Hacking",
// //         issuer: "NCCS",
// //         image: "/cert3.jpg",
// //         icon: <ShieldCheck size={16} />
// //     },
// //     {
// //         id: "03",
// //         label: "Validated",
// //         title: "IT JS Specialist",
// //         issuer: "Certiport",
// //         image: "/cert4.jpg",
// //         icon: <Zap size={16} />
// //     },
// //     {
// //         id: "04",
// //         label: "Interface",
// //         title: "Mobile / Web Dev",
// //         issuer: "SMIT",
// //         image: "/cert2.jpg",
// //         icon: <Layers3 size={16} />
// //     },
// //     {
// //         id: "05",
// //         label: "Leadership",
// //         title: "TechSpark Lead",
// //         issuer: "Forward Girls",
// //         image: "/cert5.jpg",
// //         icon: <BookOpen size={16} />
// //     }
// // ];

// // export default function DistortionCertifications() {
// //     const [activeId, setActiveId] = useState(credentials[0].id); // First image is pre-loaded

// //     // Helper to get active image
// //     const activeImg = credentials.find(c => c.id === activeId)?.image;

// //     return (
// //         <section className="relative min-h-screen bg-[#060606] text-white py-32 overflow-hidden flex flex-col justify-center">

// //             {/* Background Central Image (The canvas) */}
// //             <div className="absolute inset-0 z-0 flex items-center justify-center opacity-70">
// //                 <div className="relative w-[70vh] h-[50vh] overflow-hidden rounded-lg shadow-2xl border border-white/10">
// //                     {credentials.map((cert) => (
// //                         <motion.img
// //                             key={cert.id}
// //                             src={cert.image}
// //                             alt=""
// //                             initial={{ opacity: 0 }}
// //                             animate={{ opacity: activeId === cert.id ? 1 : 0 }}
// //                             transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
// //                             className="absolute inset-0 w-full h-full object-cover grayscale"
// //                         />
// //                     ))}
// //                     {/* Blend Mode Overlay for dramatic effect */}
// //                     <div className="absolute inset-0 bg-black/30 mix-blend-multiply" />
// //                 </div>
// //             </div>

// //             {/* Foreground Content */}
// //             <div className="relative z-10 max-w-[1700px] mx-auto px-6 w-full">

// //                 {/* Header - Minimal & Rotated */}
// //                 <div className="absolute top-10 left-10 flex items-center gap-2 -rotate-90 origin-left text-orange-500">
// //                     <Zap size={14} className="animate-pulse" />
// //                     <span className="text-xs font-mono tracking-widest uppercase">Verified // Credentials</span>
// //                 </div>

// //                 {/* The List - Split typography */}
// //                 <div className="flex flex-col items-center gap-2">
// //                     {credentials.map((cert, index) => (
// //                         <div
// //                             key={cert.id}
// //                             onMouseEnter={() => setActiveId(cert.id)}
// //                             className="group relative flex items-center justify-center w-full cursor-pointer py-2"
// //                         >
// //                             {/* Perspective Text Row */}
// //                             <motion.div
// //                                 className="flex items-center gap-10"
// //                                 style={{ perspective: "1000px" }}
// //                             >
// //                                 {/* 1. ID (Serif, small) */}
// //                                 <span className="font-serif italic text-3xl md:text-5xl text-white/20 group-hover:text-white transition-colors duration-500">
// //                                     {cert.id}
// //                                 </span>

// //                                 {/* 2. Main Title (Huge, Bold, Distorted) */}
// //                                 <motion.h3
// //                                     initial={{ rotateX: 35, opacity: 0.7, skewX: 10 }}
// //                                     whileHover={{ rotateX: 0, opacity: 1, skewX: 0, scale: 1.05 }}
// //                                     transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
// //                                     className="text-6xl md:text-9xl font-bold tracking-tighter mix-blend-difference"
// //                                 >
// //                                     {cert.title}
// //                                 </motion.h3>

// //                                 {/* 3. Label/Issuer (Mono, small) */}
// //                                 <div className="flex flex-col opacity-0 group-hover:opacity-100 transition-opacity duration-700 translate-x-10 group-hover:translate-x-0">
// //                                     <div className="flex items-center gap-2 text-xs font-mono text-white/50 uppercase tracking-wider">
// //                                         {cert.icon} {cert.label}
// //                                     </div>
// //                                     <p className="text-sm text-orange-500 font-medium">{cert.issuer}</p>
// //                                 </div>

// //                             </motion.div>
// //                         </div>
// //                     ))}
// //                 </div>
// //             </div>

// //             {/* Footer subtle text */}
// //             <div className="absolute bottom-10 right-10 text-right opacity-30 text-xs font-mono">
// //                 <p>Interactive Archive v4.2</p>
// //                 <p>[// End of validated stream]</p>
// //             </div>

// //         </section>
// //     );
// // }


// // "use client"
// // import React, { useState } from 'react';
// // import { motion, AnimatePresence } from 'framer-motion';
// // import { ArrowUpRight } from 'lucide-react';

// // const certifications = [
// //     {
// //         id: "01",
// //         title: "Full Stack MEAN/MERN",
// //         org: "NAVTTC",
// //         image: "/full Stack Javascript.jpg",
// //         tags: ["MongoDB", "Express", "Angular", "Node"]
// //     },
// //     {
// //         id: "02",
// //         title: "Ethical Hacking",
// //         org: "NCCS",
// //         image: "/cert3.jpg",
// //         tags: ["Cybersec", "Network", "Pen-Testing"]
// //     },
// //     {
// //         id: "03",
// //         title: "IT Specialist (JS)",
// //         org: "Certiport",
// //         image: "/cert4.jpg",
// //         tags: ["JavaScript", "Logic", "Algorithms"]
// //     },
// //     {
// //         id: "04",
// //         title: "Web & Mobile App Dev",
// //         org: "SMIT",
// //         image: "/cert2.jpg",
// //         tags: ["React Native", "Firebase", "Web"]
// //     },
// //     {
// //         id: "05",
// //         title: "TechSpark Lead",
// //         org: "Forward Girls",
// //         image: "/cert5.jpg",
// //         tags: ["Leadership", "Community", "Tech"]
// //     }
// // ];

// // export default function KineticCertifications() {
// //     const [hoveredId, setHoveredId] = useState(null);

// //     return (
// //         <section className="relative py-32 bg-[#0a0a0a] text-[#e5e5e5] cursor-default overflow-hidden">
// //             {/* Ambient Noise Overlay */}
// //             <div className="absolute inset-0 opacity-[0.03] pointer-events-none bg-[url('https://grainy-gradients.vercel.app/noise.svg')]" />

// //             <div className="max-w-[1400px] mx-auto px-6 relative z-10">

// //                 {/* Header */}
// //                 <div className="flex flex-col mb-24">
// //                     <motion.p
// //                         initial={{ opacity: 0 }}
// //                         whileInView={{ opacity: 1 }}
// //                         className="text-xs font-mono tracking-[0.3em] uppercase text-orange-500 mb-4"
// //                     >
// //                         Validation & Mastery
// //                     </motion.p>
// //                     <h2 className="text-6xl md:text-8xl font-bold tracking-tighter inline-flex flex-wrap gap-x-4">
// //                         <span>The</span>
// //                         <span className="text-transparent stroke-text shadow-white">Archives</span>
// //                     </h2>
// //                 </div>

// //                 {/* Interactive List */}
// //                 <div className="flex flex-col border-t border-white/10">
// //                     {certifications.map((cert) => (
// //                         <div
// //                             key={cert.id}
// //                             onMouseEnter={() => setHoveredId(cert.id)}
// //                             onMouseLeave={() => setHoveredId(null)}
// //                             className="group relative border-b border-white/10 py-10 md:py-14 flex items-center justify-between"
// //                         >
// //                             {/* Hover Image Reveal (Background Layer) */}
// //                             <AnimatePresence>
// //                                 {hoveredId === cert.id && (
// //                                     <motion.div
// //                                         initial={{ opacity: 0, clipPath: 'inset(100% 0 0 0)' }}
// //                                         animate={{ opacity: 0.4, clipPath: 'inset(0% 0 0 0)' }}
// //                                         exit={{ opacity: 0, clipPath: 'inset(100% 0 0 0)' }}
// //                                         transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
// //                                         className="absolute inset-0 z-0 overflow-hidden"
// //                                     >
// //                                         <img
// //                                             src={cert.image}
// //                                             alt=""
// //                                             className="w-full h-full object-cover grayscale transition-transform duration-[2s] scale-110 group-hover:scale-100"
// //                                         />
// //                                     </motion.div>
// //                                 )}
// //                             </AnimatePresence>

// //                             {/* Content Layer */}
// //                             <div className="relative z-10 flex flex-col md:flex-row md:items-center gap-6 w-full">
// //                                 <span className="text-sm font-mono text-white/30">{cert.id}</span>

// //                                 <div className="flex-1">
// //                                     <h3 className="text-3xl md:text-6xl font-semibold tracking-tight transition-all duration-500 group-hover:translate-x-6">
// //                                         {cert.title}
// //                                     </h3>
// //                                     <div className="flex gap-2 mt-4 opacity-0 group-hover:opacity-100 transition-all duration-500 translate-y-2 group-hover:translate-y-0 delay-100">
// //                                         {cert.tags.map(tag => (
// //                                             <span key={tag} className="text-[10px] uppercase tracking-widest border border-white/20 px-2 py-0.5 rounded-full">
// //                                                 {tag}
// //                                             </span>
// //                                         ))}
// //                                     </div>
// //                                 </div>

// //                                 <div className="flex flex-col items-end gap-2 text-right">
// //                                     <p className="text-lg md:text-xl font-medium text-white/50 group-hover:text-white transition-colors">
// //                                         {cert.org}
// //                                     </p>
// //                                     <div className="overflow-hidden">
// //                                         <ArrowUpRight
// //                                             size={32}
// //                                             className="transition-transform duration-500 -translate-x-8 translate-y-8 group-hover:translate-x-0 group-hover:translate-y-0 text-orange-500"
// //                                         />
// //                                     </div>
// //                                 </div>
// //                             </div>
// //                         </div>
// //                     ))}
// //                 </div>
// //             </div>

// //             <style jsx>{`
// //                 .stroke-text {
// //                     -webkit-text-stroke: 1px rgba(255,255,255,0.2);
// //                     color: transparent;
// //                 }
// //             `}</style>
// //         </section>
// //     );
// // }

// // "use client"
// // import React from 'react';
// // import { motion } from 'framer-motion';
// // import { Shield, Code, Globe, Zap, Terminal, ExternalLink } from 'lucide-react';

// // const certs = [
// //     {
// //         title: "Full Stack MEAN/MERN",
// //         org: "NAVTTC",
// //         icon: <Code size={24} />,
// //         size: "md:col-span-2",
// //         bg: "from-orange-500/20 to-transparent",
// //         image: "/full Stack Javascript.jpg"
// //     },
// //     {
// //         title: "Ethical Hacking",
// //         org: "NCCS",
// //         icon: <Shield size={24} />,
// //         size: "md:col-span-1",
// //         bg: "from-blue-500/20 to-transparent",
// //         image: "/cert3.jpg"
// //     },
// //     {
// //         title: "IT Specialist (JS)",
// //         org: "Certiport",
// //         icon: <Terminal size={24} />,
// //         size: "md:col-span-1",
// //         bg: "from-yellow-500/20 to-transparent",
// //         image: "/cert4.jpg"
// //     },
// //     {
// //         title: "Web & Mobile App Dev",
// //         org: "SMIT",
// //         icon: <Globe size={24} />,
// //         size: "md:col-span-2",
// //         bg: "from-emerald-500/20 to-transparent",
// //         image: "/cert2.jpg"
// //     },
// //     {
// //         title: "TechSpark Lead",
// //         org: "Forward Girls",
// //         icon: <Zap size={24} />,
// //         size: "md:col-span-3",
// //         bg: "from-purple-500/20 to-transparent",
// //         image: "/cert5.jpg"
// //     }
// // ];

// // export default function ModernCertifications() {
// //     return (
// //         <section className="py-24 bg-[#050505] text-white overflow-hidden">
// //             <div className="max-w-7xl mx-auto px-6">

// //                 {/* Header: Minimalist & Bold */}
// //                 <div className="mb-16 flex flex-col md:flex-row md:items-end justify-between gap-6">
// //                     <div className="space-y-4">
// //                         <motion.span
// //                             initial={{ opacity: 0, y: 10 }}
// //                             whileInView={{ opacity: 1, y: 0 }}
// //                             className="px-3 py-1 rounded-full border border-white/10 text-xs font-mono uppercase tracking-tighter bg-white/5"
// //                         >
// //                             Credentials.json
// //                         </motion.span>
// //                         <h2 className="text-5xl md:text-7xl font-bold tracking-tight">
// //                             Verified <span className="text-transparent bg-clip-text bg-gradient-to-r from-gray-400 to-white italic">Skills.</span>
// //                         </h2>
// //                     </div>
// //                     <p className="text-gray-500 max-w-sm text-lg leading-relaxed font-light">
// //                         A collection of global certifications validating my path through engineering and security.
// //                     </p>
// //                 </div>

// //                 {/* Bento Grid */}
// //                 <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
// //                     {certs.map((cert, i) => (
// //                         <motion.div
// //                             key={i}
// //                             whileHover={{ y: -5 }}
// //                             className={`group relative overflow-hidden rounded-3xl border border-white/10 bg-white/5 p-8 transition-all duration-500 ${cert.size}`}
// //                         >
// //                             {/* Animated Gradient Backdrop */}
// //                             <div className={`absolute inset-0 bg-gradient-to-br ${cert.bg} opacity-0 group-hover:opacity-100 transition-opacity duration-500`} />

// //                             <div className="relative z-10 flex flex-col h-full justify-between">
// //                                 <div className="flex justify-between items-start">
// //                                     <div className="p-3 rounded-2xl bg-white/10 backdrop-blur-md border border-white/10 text-white group-hover:scale-110 transition-transform duration-500">
// //                                         {cert.icon}
// //                                     </div>
// //                                     <ExternalLink size={18} className="text-gray-600 group-hover:text-white transition-colors" />
// //                                 </div>

// //                                 <div className="mt-12">
// //                                     <p className="text-xs font-mono text-gray-500 uppercase tracking-widest mb-2">{cert.org}</p>
// //                                     <h3 className="text-2xl md:text-3xl font-medium leading-tight group-hover:tracking-wide transition-all duration-500">
// //                                         {cert.title}
// //                                     </h3>
// //                                 </div>
// //                             </div>

// //                             {/* Modern "Glass" Certificate Preview (appears on hover) */}
// //                             <div className="absolute top-4 right-4 w-32 h-20 opacity-0 group-hover:opacity-100 rotate-12 group-hover:rotate-0 transition-all duration-700 pointer-events-none">
// //                                 <img
// //                                     src={cert.image}
// //                                     alt="Certification"
// //                                     className="w-full h-full object-cover rounded-lg shadow-2xl border border-white/20 blur-[2px] group-hover:blur-0"
// //                                 />
// //                             </div>
// //                         </motion.div>
// //                     ))}
// //                 </div>

// //                 {/* Footer subtle text */}
// //                 <div className="mt-12 text-center">
// //                     <span className="text-gray-600 text-sm font-mono tracking-widest uppercase">
// //               // End of Credentials
// //                     </span>
// //                 </div>
// //             </div>
// //         </section>
// //     );
// // }




// // "use client"

// // import React, { useState } from 'react';
// // import { ArrowUpRight, Award, ExternalLink } from 'lucide-react';
// // import { motion, AnimatePresence } from 'framer-motion';

// // const certifications = [
// //     {
// //         title: "Full Stack MEAN/MERN",
// //         issuer: "NAVTTC",
// //         year: "2023",
// //         image: "/path-to-navttc-img.jpg", // Replace with your image paths
// //         color: "#FF5C39"
// //     },
// //     {
// //         title: "Web & Mobile App Dev",
// //         issuer: "SMIT",
// //         year: "2023",
// //         image: "/path-to-smit-img.jpg",
// //         color: "#91D8E4"
// //     },
// //     {
// //         title: "Ethical Hacking",
// //         issuer: "NCCS",
// //         year: "2024",
// //         image: "/path-to-nccs-img.jpg",
// //         color: "#D4FF59"
// //     },
// //     {
// //         title: "IT Specialist (JavaScript)",
// //         issuer: "Certiport / Pearson",
// //         year: "2024",
// //         image: "/path-to-certiport-img.jpg",
// //         color: "#A855F7"
// //     },
// //     {
// //         title: "Forward TechSpark Lead",
// //         issuer: "Forward Girls College",
// //         year: "2024",
// //         image: "/path-to-spark-img.jpg",
// //         color: "#FF3366"
// //     }
// // ];

// // export default function Certifications() {
// //     const [hoveredIndex, setHoveredIndex] = useState(null);

// //     return (
// //         <section className="py-24 bg-white overflow-hidden">
// //             <div className="px-6 md:px-16 max-w-[1400px] mx-auto">

// //                 {/* Header Section */}
// //                 <div className="flex flex-col md:flex-row justify-between items-start mb-20 gap-8">
// //                     <div className="max-w-2xl">
// //                         <h3 className="flex items-center gap-2 text-sm font-bold uppercase tracking-widest text-gray-400 mb-4">
// //                             <Award size={16} className="text-black" /> Validated Expertise
// //                         </h3>
// //                         <h2 className="text-5xl md:text-7xl font-medium tracking-tighter leading-none text-black">
// //                             Certifications & <span className="text-gray-400 italic">Honors.</span>
// //                         </h2>
// //                     </div>
// //                     <div className="pt-4">
// //                         <p className="text-gray-500 max-w-xs text-lg">
// //                             Rigorous training and global standards that back my technical execution.
// //                         </p>
// //                     </div>
// //                 </div>

// //                 {/* Interactive List */}
// //                 <div className="relative border-t border-gray-200">
// //                     {certifications.map((cert, index) => (
// //                         <div
// //                             key={index}
// //                             onMouseEnter={() => setHoveredIndex(index)}
// //                             onMouseLeave={() => setHoveredIndex(null)}
// //                             className="group relative border-b border-gray-200 py-8 md:py-12 flex flex-col md:flex-row md:items-center justify-between cursor-pointer transition-all duration-500"
// //                         >
// //                             {/* Background Highlight on Hover */}
// //                             <div className="absolute inset-0 bg-gray-50 scale-y-0 group-hover:scale-y-100 transition-transform duration-300 origin-bottom -z-10" />

// //                             <div className="flex flex-col gap-1 z-10">
// //                                 <span className="text-xs font-mono text-gray-400">0{index + 1} — {cert.issuer}</span>
// //                                 <h4 className="text-3xl md:text-5xl font-medium group-hover:translate-x-4 transition-transform duration-500">
// //                                     {cert.title}
// //                                 </h4>
// //                             </div>

// //                             <div className="flex items-center gap-8 mt-4 md:mt-0 z-10">
// //                                 <span className="text-lg font-medium text-gray-400">{cert.year}</span>
// //                                 <div className="w-12 h-12 rounded-full border border-gray-200 flex items-center justify-center group-hover:bg-black group-hover:text-white transition-colors duration-300">
// //                                     <ArrowUpRight size={20} />
// //                                 </div>
// //                             </div>

// //                             {/* Floating Image Preview */}
// //                             <AnimatePresence>
// //                                 {hoveredIndex === index && (
// //                                     <motion.div
// //                                         initial={{ opacity: 0, scale: 0.8, x: 20 }}
// //                                         animate={{ opacity: 1, scale: 1, x: 0 }}
// //                                         exit={{ opacity: 0, scale: 0.8, x: 20 }}
// //                                         className="hidden lg:block absolute right-[20%] top-1/2 -translate-y-1/2 w-64 h-40 pointer-events-none z-50 shadow-2xl rounded-lg overflow-hidden border-4 border-white"
// //                                     >
// //                                         <img
// //                                             src={cert.image}
// //                                             alt={cert.title}
// //                                             className="w-full h-full object-cover"
// //                                         />
// //                                     </motion.div>
// //                                 )}
// //                             </AnimatePresence>
// //                         </div>
// //                     ))}
// //                 </div>
// //             </div>
// //         </section>
// //     );
// // }



// // import { ArrowUpRight, ArrowDownRight, Play, Zap, Coffee, Globe, Shield } from 'lucide-react';
// // export default function Awards() {
// //     const awards = [
// //         { title: "Security Excellence.", date: "Sep 25, 2023", project: "E-Commerce Build.", color: "bg-[#FF5C39]", text: "text-white" },
// //         { title: "Performance Award.", date: "Oct 12, 2023", project: "SRE Platform.", color: "bg-[#91D8E4]", text: "text-black" },
// //         { title: "UX/UI Honors.", date: "Jan 15, 2024", project: "Global Dash.", color: "bg-[#D4FF59]", text: "text-black" },
// //         { title: "Mobile Excellence.", date: "Mar 02, 2024", project: "Fitness App.", color: "bg-[#000000]", text: "text-white" },
// //         { title: "Site of the Day.", date: "Apr 22, 2024", project: "EdTech Portal.", color: "bg-[#FF3366]", text: "text-white" }
// //     ];
// //     return (
// //         <section className="mb-32 overflow-hidden pt-20 border-t border-gray-100">
// //             <div className="px-6 md:px-16 max-w-[1900px] mx-auto flex flex-col md:flex-row justify-between items-start md:items-end mb-16 gap-6">
// //                 <div>
// //                     <div className="flex items-center gap-2 mb-4">
// //                         <span className="w-1.5 h-1.5 bg-black rounded-full"></span>
// //                         <span className="text-sm font-medium">I don't pay for awards</span>
// //                     </div>
// //                     <h2 className="text-4xl md:text-5xl font-medium tracking-tight max-w-lg leading-[1.1]">
// //                         I win global certifications and get recognised for my expertise
// //                     </h2>
// //                 </div>
// //                 <button className="bg-[#D4FF59] hover:bg-[#c6f846] transition-colors text-black px-6 py-2.5 rounded-full flex items-center gap-2 font-bold text-sm shadow-[2px_2px_0_0_#000]">
// //                     You could be next <ArrowUpRight size={18} />
// //                 </button>
// //             </div>

// //             <div className="relative w-full overflow-hidden py-10">
// //                 <div className="animate-marquee gap-8 flex items-stretch" style={{ animationDirection: 'reverse', animationDuration: '45s' }}>
// //                     {[...awards, ...awards, ...awards].map((award, idx) => (
// //                         <div key={idx} className={`w-[260px] h-[340px] md:w-[300px] md:h-[400px] rounded-3xl ${award.color} ${award.text} p-2 flex flex-col flex-shrink-0 shadow-lg hover:!-translate-y-4 transition-transform duration-500 cursor-pointer`}>
// //                             <div className="border-2 border-current rounded-2xl w-full h-full p-6 flex flex-col justify-between opacity-80">
// //                                 <div className="text-4xl font-bold font-serif opacity-50">W.</div>
// //                                 <div>
// //                                     <h3 className="text-2xl font-bold mb-2 tracking-tight">{award.title}</h3>
// //                                     <div className="text-sm opacity-80">{award.date}</div>
// //                                     <div className="text-sm mt-4 font-medium">{award.project}</div>
// //                                 </div>
// //                             </div>
// //                         </div>
// //                     ))}
// //                 </div>
// //             </div>
// //         </section>
// //     );
// // }
// // "use client"
// // import React from 'react';
// // import {
// //     ArrowUpRight,
// //     ShieldCheck,
// //     GraduationCap,
// //     Code2,
// //     Smartphone,
// //     ShieldAlert,
// //     Zap,
// //     Briefcase,
// //     Award
// // } from 'lucide-react';

// // export default function Certifications() {
// //     const certs = [
// //         // Technical Certifications
// //         {
// //             title: "IT Specialist in JavaScript",
// //             org: "Pearson, CertNexus, Certiport",
// //             category: "Global Certification",
// //             icon: <GraduationCap size={20} />,
// //             color: "bg-[#f5f5f5]"
// //         },
// //         {
// //             title: "Full Stack JavaScript (MEAN/MERN)",
// //             org: "NAVTTC",
// //             category: "Technical Certification",
// //             icon: <Code2 size={20} />,
// //             color: "bg-[#f5f5f5]"
// //         },
// //         {
// //             title: "Web and Mobile App Development",
// //             org: "SMIT",
// //             category: "Professional Training",
// //             icon: <Smartphone size={20} />,
// //             color: "bg-[#f5f5f5]"
// //         },
// //         {
// //             title: "Ethical Hacking of Network & Web",
// //             org: "NAVTTC",
// //             category: "Security Certification",
// //             icon: <ShieldAlert size={20} />,
// //             color: "bg-[#f5f5f5]"
// //         },
// //         {
// //             title: "Soft Skills Training",
// //             org: "PSEB",
// //             category: "Professional Development",
// //             icon: <Zap size={20} />,
// //             color: "bg-[#f5f5f5]"
// //         },
// //         // Internships
// //         {
// //             title: "Full Stack Development Internship",
// //             org: "E Digital Pakistan (KPITB)",
// //             category: "Software House Experience",
// //             icon: <Briefcase size={20} />,
// //             color: "bg-[#f5f5f5]"
// //         },
// //         {
// //             title: "Full Stack Development Internship",
// //             org: "Strings Technologies (PSEB)",
// //             category: "Industry Experience",
// //             icon: <Briefcase size={20} />,
// //             color: "bg-[#f5f5f5]"
// //         },
// //         // Appreciation
// //         {
// //             title: "Robotics Team Lead (SpartFest)",
// //             org: "Forward Girls College",
// //             category: "Appreciation Award",
// //             icon: <Award size={20} />,
// //             color: "bg-[#f5f5f5]"
// //         }
// //     ];

// //     return (
// //         <section className="px-6 md:px-16 max-w-[1900px] mx-auto mb-2 overflow-hidden py-32 bg-white border-t border-gray-100">
// //             <div className="flex flex-col lg:flex-row gap-12 items-center">

// //                 {/* Left Side: Editorial Content */}
// //                 <div className="lg:w-1/3 flex flex-col items-start min-w-[300px] z-20 bg-white pr-8">
// //                     <div className="flex items-center gap-2 text-black text-sm mb-4">
// //                         <ShieldCheck size={18} className="text-[#c1f238] fill-black" />
// //                         <span className="text-gray-500 text-xs font-bold uppercase tracking-widest">
// //                             Verified Credentials
// //                         </span>
// //                     </div>
// //                     <h2 className="text-4xl md:text-5xl font-medium tracking-tight leading-[1.1] mb-8 text-black">
// //                         I win global certifications and get recognised for my expertise
// //                     </h2>
// //                     <button className="bg-[#c1f238] hover:bg-[#b0e025] transition-colors text-black px-6 py-2.5 rounded-full flex items-center gap-2 font-bold text-sm shadow-[2px_2px_0_0_#000]">
// //                         View all Certificates <ArrowUpRight size={18} />
// //                     </button>
// //                 </div>

// //                 {/* Right Side: Horizontal Animated Marquee */}
// //                 <div className="lg:w-2/3 relative w-full overflow-hidden py-4">
// //                     {/* Fade Overlays */}
// //                     <div className="absolute left-0 top-0 h-full w-24 z-10 pointer-events-none bg-gradient-to-r from-white to-transparent" />
// //                     <div className="absolute right-0 top-0 h-full w-24 z-10 pointer-events-none bg-gradient-to-l from-white to-transparent" />

// //                     <div className="animate-marquee gap-6 flex items-stretch">
// //                         {[...certs, ...certs].map((cert, idx) => (
// //                             <div
// //                                 key={idx}
// //                                 className={`${cert.color} p-8 md:p-10 rounded-[3rem] w-[350px] h-[350px] md:w-[450px] md:h-[450px] flex flex-col justify-between flex-shrink-0 cursor-grab active:cursor-grabbing hover:shadow-lg hover:-translate-y-2 transition-all border border-gray-100 group`}
// //                             >
// //                                 <div>
// //                                     <div className="font-mono text-[10px] uppercase tracking-widest text-gray-400 mb-6 border-b border-gray-200 pb-2">
// //                                         {cert.category}
// //                                     </div>
// //                                     <h3 className="text-2xl md:text-3xl font-bold leading-tight tracking-tighter text-black mb-4 group-hover:text-[#a2cc2f] transition-colors">
// //                                         {cert.title}
// //                                     </h3>
// //                                 </div>

// //                                 <div className="flex items-center gap-4">
// //                                     <div className="w-12 h-12 rounded-xl bg-[#c1f238] flex items-center justify-center font-bold text-xl text-black shadow-[2px_2px_0_0_#000]">
// //                                         {cert.icon}
// //                                     </div>
// //                                     <div className="flex flex-col">
// //                                         <span className="font-bold text-sm text-black leading-tight">{cert.org}</span>
// //                                         <span className="text-[10px] uppercase tracking-widest text-gray-500 font-mono mt-1">Issuing Authority</span>
// //                                     </div>
// //                                 </div>
// //                             </div>
// //                         ))}
// //                     </div>
// //                 </div>
// //             </div>

// //             <style jsx>{`
// //                 @keyframes marquee {
// //                     0% { transform: translateX(0); }
// //                     100% { transform: translateX(-50%); }
// //                 }
// //                 .animate-marquee {
// //                     display: flex;
// //                     width: max-content;
// //                     animation: marquee 40s linear infinite;
// //                 }
// //                 .animate-marquee:hover {
// //                     animation-play-state: paused;
// //                 }
// //             `}</style>
// //         </section>
// //     );
// // }


// "use client"
// import { ArrowUpRight, GraduationCap, Code2, Smartphone, ShieldAlert, Zap, Briefcase, Award } from 'lucide-react';

// export default function Certifications() {
//   const brandGreen = "bg-[#D4FF59]"; // Your website green
//   const brandBlack = "bg-[#0A1116]"; // Your website deep black/navy

//   const certs = [
//     {
//       title: "IT Specialist - JavaScript",
//       issuer: "Pearson / Certiport",
//       category: "Global Standard",
//       icon: <GraduationCap size={22} />,
//       color: brandBlack,
//       text: "text-white",
//       accent: "text-[#D4FF59]",
//       border: "border-white/10"
//     },
//     {
//       title: "Full Stack MEAN/MERN",
//       issuer: "NAVTTC",
//       category: "Engineering",
//       icon: <Code2 size={22} />,
//       color: brandGreen,
//       text: "text-black",
//       accent: "text-black/40",
//       border: "border-black/10"
//     },
//     {
//       title: "Ethical Hacking",
//       issuer: "NAVTTC",
//       category: "Security",
//       icon: <ShieldAlert size={22} />,
//       color: brandBlack,
//       text: "text-white",
//       accent: "text-[#D4FF59]",
//       border: "border-white/10"
//     },
//     {
//       title: "Web & Mobile App Dev",
//       issuer: "SMIT Training",
//       category: "Interface",
//       icon: <Smartphone size={22} />,
//       color: brandGreen,
//       text: "text-black",
//       accent: "text-black/40",
//       border: "border-black/10"
//     },
//     {
//       title: "Soft Skill Certification",
//       issuer: "PSEB",
//       category: "Professional",
//       icon: <Zap size={22} />,
//       color: brandBlack,
//       text: "text-white",
//       accent: "text-[#D4FF59]",
//       border: "border-white/10"
//     },
//     {
//       title: "Full Stack Internship",
//       issuer: "Strings Technologies",
//       category: "Industry",
//       icon: <Briefcase size={22} />,
//       color: brandGreen,
//       text: "text-black",
//       accent: "text-black/40",
//       border: "border-black/10"
//     }
//   ];

//   return (
//     <section className="mb-32 overflow-hidden pt-24 border-t border-gray-100 bg-white font-sans">
//       {/* Header Section */}
//       <div className="px-6 md:px-16 max-w-[1440px] mx-auto flex flex-col md:flex-row justify-between items-start md:items-end mb-20 gap-8">
//         <div className="max-w-2xl">
//           <div className="flex items-center gap-2 mb-6">
//             <span className="w-12 h-[2px] bg-[#D4FF59]"></span>
//             <span className="text-[10px] font-bold uppercase tracking-[0.4em] text-gray-400">
//               Verified Credentials
//             </span>
//           </div>
//           <h2 className="text-[#0A1116] text-5xl md:text-7xl font-bold tracking-tighter leading-[0.9] mb-4 uppercase">
//             Validated <br /> <span className="text-gray-300">Excellence.</span>
//           </h2>
//         </div>
//         <button className="bg-[#0A1116] text-[#D4FF59] px-10 py-4 text-xs font-bold uppercase tracking-widest hover:bg-[#D4FF59] hover:text-black transition-all duration-500 rounded-xl shadow-2xl border border-black">
//           Explore Archive
//         </button>
//       </div>

//       {/* Marquee Section */}
//       <div className="relative w-full overflow-hidden py-10">
//         <div className="animate-marquee gap-8 flex items-stretch" style={{ animationDirection: 'reverse', animationDuration: '40s' }}>
//           {[...certs, ...certs].map((cert, idx) => (
//             <div
//               key={idx}
//               className={`w-[300px] h-[400px] md:w-[340px] md:h-[440px] rounded-[2.5rem] ${cert.color} p-2 flex flex-col flex-shrink-0 shadow-2xl hover:!-translate-y-6 transition-all duration-700 cursor-pointer group relative`}
//             >
//               {/* Inner Decorative Frame */}
//               <div className={`border ${cert.border} rounded-[2.2rem] w-full h-full p-10 flex flex-col justify-between relative z-10`}>

//                 <div className="flex justify-between items-start">
//                   <div className="flex flex-col">
//                     <div className={`text-4xl font-black font-serif opacity-20 uppercase tracking-tighter italic ${cert.text}`}>
//                       Cert.
//                     </div>
//                     <div className={`w-8 h-[2px] mt-2 ${idx % 2 === 0 ? 'bg-[#D4FF59]' : 'bg-black/20'}`}></div>
//                   </div>
//                   <div className={`p-3 rounded-2xl transition-all duration-500 group-hover:scale-110 ${idx % 2 === 0 ? 'bg-white/5 text-[#D4FF59]' : 'bg-black/5 text-black'}`}>
//                     {cert.icon}
//                   </div>
//                 </div>

//                 <div className={cert.text}>
//                   <div className={`text-[9px] uppercase tracking-[0.3em] font-black mb-3 opacity-50`}>
//                     {cert.category}
//                   </div>
//                   <h3 className="text-2xl md:text-3xl font-bold mb-4 tracking-tight leading-[1.1] uppercase">
//                     {cert.title}
//                   </h3>
//                   <div className={`pt-6 border-t ${idx % 2 === 0 ? 'border-white/10' : 'border-black/10'} mt-6 flex flex-col gap-1`}>
//                     <span className="text-[9px] font-bold uppercase tracking-widest opacity-40">Authority</span>
//                     <span className="text-xs font-bold tracking-tight">{cert.issuer}</span>
//                   </div>
//                 </div>
//               </div>

//               {/* Subtle Brand Glow for Black Cards */}
//               {idx % 2 === 0 && (
//                 <div className="absolute -bottom-10 -right-10 w-32 h-32 bg-[#D4FF59]/10 blur-[50px] rounded-full pointer-events-none" />
//               )}
//             </div>
//           ))}
//         </div>
//       </div>

//       <style jsx>{`
//         @keyframes marquee {
//             0% { transform: translateX(0); }
//             100% { transform: translateX(-50%); }
//         }
//         .animate-marquee {
//             display: flex;
//             width: max-content;
//             animation: marquee linear infinite;
//         }
//         .animate-marquee:hover {
//             animation-play-state: paused;
//         }
//       `}</style>
//     </section>
//   );
// }

"use client" // Add this at the very top
import { ArrowUpRight, ShieldCheck, GraduationCap, Code2, Smartphone, ShieldAlert, Zap, Briefcase, Award } from 'lucide-react';

export default function Certifications() {
  const certs = [
    // Technical Certifications
    {
      title: "IT Specialist - JavaScript",
      issuer: "Pearson, CertNexus, Certiport",
      category: "Global Certification",
      icon: <GraduationCap size={20} />,
      color: "bg-[#f5f5f5]",
      text: "text-black"
    },
    {
      title: "Full Stack JavaScript (MEAN/MERN)",
      issuer: "NAVTTC",
      category: "Technical Certification",
      icon: <Code2 size={20} />,
      color: "bg-[#D4FF59]",
      text: "text-black"
    },
    {
      title: "Web & Mobile App Development",
      issuer: "Saylani Mass IT Training - SMIT",
      category: "Professional Training",
      icon: <Smartphone size={20} />,
      color: "bg-[#000000]",
      text: "text-white"
    },
    {
      title: "Ethical Hacking (Network & Web)",
      issuer: "NAVTTC",
      category: "Security Certification",
      icon: <ShieldAlert size={20} />,
      color: "bg-[#91D8E4]",
      text: "text-black"
    },
    {
      title: "Soft Skill Certification",
      issuer: "Pakistan Software Export Board",
      category: "Professional Skills Development",
      icon: <Zap size={20} />,
      color: "bg-[#FF5C39]",
      text: "text-white"
    },
    // Internships
    {
      title: "Full Stack Development ",
      issuer: "E-Digital Pakistan - KPITB",
      category: "Software House Experience",
      icon: <Briefcase size={20} />,
      color: "bg-[#f5f5f5]",
      text: "text-black"
    },
    {
      title: "Full Stack Development",
      issuer: "Strings Technologies - PSEB",
      category: "Industry Experience",
      icon: <Briefcase size={20} />,
      color: "bg-[#FF3366]",
      text: "text-white"
    },
    // Appreciation
    {
      title: "Leading Robotics Team - SpartFest",
      issuer: "Forward Girls College",
      category: "Appreciation Award",
      icon: <Award size={20} />,
      color: "bg-[#D4FF59]",
      text: "text-black"
    }
  ];

  return (
    <section className="mb-16 sm:mb-24 lg:mb-32 overflow-hidden pt-12 sm:pt-16 lg:pt-20 border-t border-gray-100 text-black">
      <div className="px-4 sm:px-6 md:px-12 lg:px-16 max-w-[1900px] mx-auto flex flex-col md:flex-row justify-between items-start md:items-end mb-10 sm:mb-14 lg:mb-16 gap-6">
        <div>
          <div className="flex items-center gap-2 mb-3 sm:mb-4">
            <span className="w-1.5 h-1.5 bg-black rounded-full"></span>
            <span className="text-xs sm:text-sm font-medium">Verified Credentials</span>
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-medium tracking-tight max-w-lg leading-[1.1]">
            I win global certifications and get recognised for my expertise
          </h2>
        </div>
        <button className="bg-[#D4FF59]  transition-colors text-black px-5 sm:px-6 py-2.5 rounded-full flex items-center gap-2 font-medium text-xs sm:text-sm ">
          You could be the next <ArrowUpRight size={18} />
        </button>
      </div>

      <div className="relative w-full overflow-hidden py-6 sm:py-10">
        <div className="animate-marquee gap-4 sm:gap-6 lg:gap-8 flex items-stretch" style={{ animationDirection: 'reverse', animationDuration: '45s' }}>
          {[...certs, ...certs].map((cert, idx) => (
            <div key={idx} className={`w-[220px] h-[300px] sm:w-[260px] sm:h-[340px] md:w-[300px] md:h-[400px] rounded-3xl ${cert.color} ${cert.text} p-2 flex flex-col flex-shrink-0 shadow-lg hover:!-translate-y-4 transition-transform duration-500 cursor-pointer`}>
              <div className="border-2 border-current rounded-2xl w-full h-full p-4 sm:p-6 flex flex-col justify-between opacity-80">
                <div className="flex justify-between items-start">
                  <div className="text-3xl sm:text-4xl font-bold font-serif opacity-50 uppercase tracking-tighter">Cert.</div>
                  <div className="mt-1">{cert.icon}</div>
                </div>
                <div>
                  <div className="text-[10px] uppercase tracking-widest font-bold opacity-60 mb-1.5 sm:mb-2">
                    {cert.category}
                  </div>
                  <h3 className="text-base sm:text-lg md:text-[20px] font-bold mb-2 tracking-tight leading-tight">
                    {cert.title}
                  </h3>
                  <div className="text-xs sm:text-sm font-medium mt-3 sm:mt-4 border-t border-current pt-2 sm:pt-3">
                    {cert.issuer}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      <style jsx>{`
                @keyframes marquee {
                    0% { transform: translateX(0); }
                    100% { transform: translateX(-50%); }
                }
                .animate-marquee {
                    display: flex;
                    width: max-content;
                    animation: marquee linear infinite;
                }
            `}</style>
    </section>
  );
}
