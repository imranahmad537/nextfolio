// "use client";

// import React, { useEffect } from 'react';
// import Link from 'next/link';
// import {
//     ArrowUpRight, Hexagon, X, Layers, MessageSquare, Tag, Crosshair, Monitor, Code,
//     Smartphone, Zap, Shield, Search, PenTool, ShoppingCart, Database, BarChart,
//     Settings, Globe, Users, Package, LayoutDashboard, Briefcase, Layout, Edit3,
//     Compass, Palette, BookOpen, Mic, Flag, RefreshCcw, Rocket
// } from 'lucide-react';
// import Navbar from '@/components/Navbar';
// import Footer from '@/components/Footer';
// import MarqueeText from '@/components/Sections/MarqueeText';

// export default function ServiceDetails({ data }: { data: any }) {
//     useEffect(() => {
//         window.scrollTo(0, 0);
//     }, [data]);

//     const iconMap: any = {
//         Hexagon, X, Layers, MessageSquare, Tag, Crosshair, Monitor, Code, Smartphone,
//         Zap, Shield, Search, PenTool, ShoppingCart, Database, BarChart, Settings,
//         Globe, Users, Package, LayoutDashboard, Briefcase, Layout, Edit3,
//         Compass, Palette, BookOpen, Mic, Flag, RefreshCcw, Rocket
//     };

//     const getIcon = (icon: string) => {
//         const IconComponent = iconMap[icon];
//         return IconComponent ? <IconComponent size={28} /> : <Zap size={28} />;
//     };

//     return (
//         <div className="font-sans bg-white min-h-screen">


//             {/* 1. HERO SECTION */}
//             <section className="px-6 md:px-16 pt-32 lg:pt-42 pb-10 text-black font-sans">
//                 {/* Flex Container: Stacks vertically on mobile (flex-col), row on desktop (lg:flex-row) */}
//                 <div className="max-w-[1700px] mx-auto  flex flex-col lg:flex-row lg:justify-between items-start gap-12 lg:gap-16">

//                     {/* Left Side Content - Grows to fill available space gracefully */}
//                     <div className="flex-1 min-w-[320px] pt-10 max-w-[950px] flex flex-col items-start">
//                         <h1 className="text-4xl md:text-5xl lg:text-7xl font-semibold tracking-tight leading-[1.08] text-black w-full">
//                             <span className="text-[14px] font-medium text-black mr-8 lg:mr-16 inline-block transform tracking-tight leading-[1.10] -translate-y-1">
//                                 <span className="w-1.5 h-2 bg-black rounded-full inline-block mr-3 mb-0.5"></span>
//                                 {data.hero.subtitle}
//                             </span>
//                             {data.hero.title}
//                         </h1>
//                         <div className="mt-12">
//                             <Link href="/contact" className="bg-[#D4FF59] hover:bg-black hover:text-white transition-all duration-300 text-black px-8 py-3.5 rounded-full flex items-center gap-2 font-bold text-sm shadow-md">
//                                 Get Started <ArrowUpRight size={18} />
//                             </Link>
//                         </div>
//                     </div>

//                     {/* Right Side Content (Capabilities Checklist) - Prevents shrinkage or text splitting */}
//                     <div className="flex-shrink-0 lg:pt-3 lg:w-[320px]">
//                         <h4 className="text-[13px] text-gray-800 font-medium tracking-[0.12em] mb-5 lg:mb-10 uppercase whitespace-nowrap">
//                             {data.capabilities?.listTitle || "Our Capabilities"}
//                         </h4>
//                         <ul className="space-y-3.5">
//                             {(data.capabilities?.items || []).map((item: string, idx: number) => (
//                                 <li key={idx} className="flex items-center gap-3 py-1 whitespace-nowrap">
//                                     <div className="w-6 h-6 bg-black rounded-full flex items-center justify-center flex-shrink-0">
//                                         <svg width="12" height="12" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
//                                             <path d="M20 6L9 17L4 12" stroke="white" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
//                                         </svg>
//                                     </div>
//                                     <span className="text-base lg:text-[20px] font-medium text-[#1a1a1a]">{item}</span>
//                                 </li>
//                             ))}
//                         </ul>
//                     </div>

//                 </div>
//             </section>
//             {/* 2. FAVOURITE PROJECTS SECTION */}
//             {(data.projects?.items?.length > 0) && (
//                 <section className="px-6 md:px-16 py-20 bg-[#fbfbfb] overflow-hidden font-['Poppins']">
//                     <div className="max-w-[1700px] mx-auto">
//                         <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-16 gap-6">
//                             <h2 className="text-4xl md:text-5xl lg:text-6xl font-medium tracking-tight max-w-2xl leading-[1.05] font-['Oldschool_Grotesk']">
//                                 {data.projects.title || "Our favourite Projects"}
//                             </h2>
//                             <button className="bg-[#D4FF59] text-black px-6 py-3 rounded-full flex items-center gap-2 font-bold text-sm hover:bg-black hover:text-white transition-all shadow-lg">
//                                 View our work <ArrowUpRight size={18} />
//                             </button>
//                         </div>
//                         <div className="flex overflow-x-auto gap-8 pb-12 scrollbar-hide snap-x">
//                             {data.projects.items.map((project: any) => (
//                                 <div key={project.id} className="w-[85vw] md:w-[450px] lg:w-[550px] flex-shrink-0 group cursor-pointer snap-start">
//                                     <div className="w-full aspect-[5/3] rounded-[2rem] overflow-hidden mb-6 bg-gray-200">
//                                         <img src={project.image} alt={project.title} className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110" />
//                                     </div>
//                                     <div className="flex items-center gap-2 text-sm font-medium text-gray-400 mb-2">
//                                         <span>{project.year || "2024"}</span>
//                                         <span className="w-1.5 h-1.5 bg-gray-300 rounded-full"></span>
//                                         <span>{project.client || "Featured Client"}</span>
//                                     </div>
//                                     <h3 className="text-2xl md:text-3xl lg:text-4xl font-semibold tracking-tight leading-tight font-['Oldschool_Grotesk']">
//                                         {project.title}
//                                     </h3>
//                                 </div>
//                             ))}
//                         </div>
//                     </div>
//                 </section>
//             )}

//             {/* 3. TECHNOLOGIES */}
//             {data.technologies?.items?.length > 0 && (
//                 <section className="px-6 md:px-16 py-24 bg-white overflow-hidden">
//                     <div className="w-full mx-auto">
//                         <h2 className="text-3xl md:text-4xl lg:text-5xl font-medium tracking-tight mb-14 max-w-4xl text-black">
//                             {data.technologies.title || "We use the latest technologies available to create timeless designs."}
//                         </h2>
//                         <div className="relative overflow-hidden w-full py-4">
//                             <div className="animate-marquee gap-6 md:gap-10 flex whitespace-nowrap">
//                                 {[...data.technologies.items, ...data.technologies.items, ...data.technologies.items].map((tech: any, idx: number) => (
//                                     <div key={idx} className="bg-[#f3f3f3] rounded-2xl p-6 md:p-8 flex flex-col items-center justify-center gap-3 min-w-[180px] md:min-w-[240px] h-24 md:h-32 hover:bg-gray-100 transition-all cursor-pointer flex-shrink-0 group shadow-sm border border-gray-100/50">
//                                         <img src={tech.logo} alt={tech.name} className="max-h-9 md:max-h-12 w-auto object-contain transition-all duration-300" />
//                                         <span className="text-[11px] font-semibold tracking-wide text-gray-500 uppercase text-center leading-tight">{tech.name}</span>
//                                     </div>
//                                 ))}
//                             </div>
//                         </div>
//                     </div>
//                 </section>
//             )}

//             {/* 4. SERVICES GRID */}
//             {data.hero.subservices?.length > 0 && (
//                 <section className="px-6 md:px-16 py-24 bg-black text-white rounded-t-[4rem] font-['Poppins']">
//                     <div className="max-w-[1600px] mx-auto">
//                         <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center mb-20 gap-12">
//                             <div className="flex flex-col items-start gap-4">
//                                 <div className="flex items-center gap-2">
//                                     <span className="w-1.5 h-1.5 bg-white rounded-full"></span>
//                                     <span className="text-sm font-semibold tracking-widest uppercase opacity-80">Full Service Offering</span>
//                                 </div>
//                                 <h2 className="text-4xl md:text-5xl lg:text-6xl font-medium tracking-tight leading-[1.1] max-w-2xl text-white font-['Oldschool_Grotesk']">
//                                     {data.cms?.title || "Solutions built to perform beautifully."}
//                                 </h2>
//                             </div>
//                             <button className="bg-[#D4FF59] hover:scale-105 transition-transform text-black px-8 py-4 rounded-full flex items-center gap-2 font-bold text-[15px] shadow-lg">
//                                 Get in touch today <ArrowUpRight size={20} />
//                             </button>
//                         </div>
//                         <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-12 gap-y-12">
//                             {data.hero.subservices.map((sub: any) => (
//                                 <div key={sub.id} className="flex flex-col items-start group">
//                                     <div className="mb-8 p-4 bg-[#D4FF59] text-black rounded-2xl group-hover:rotate-6 transition-transform duration-500 flex items-center justify-center w-16 h-16 shadow-[4px_4px_0_0_#fff]">
//                                         {getIcon(sub.icon)}
//                                     </div>
//                                     <h3 className="text-2xl md:text-3xl font-semibold mb-4 tracking-tight">{sub.name}</h3>
//                                     <p className="text-gray-400 leading-relaxed text-base md:text-lg">{sub.description}</p>
//                                     <div className="mt-8 h-px w-full bg-white/10 group-hover:bg-[#D4FF59] transition-colors" />
//                                 </div>
//                             ))}
//                         </div>
//                     </div>
//                 </section>
//             )}
//             <MarqueeText />

//         </div>
//     );
// }
"use client";

import React, { useEffect } from 'react';
import Link from 'next/link';
import {
    ArrowUpRight, Hexagon, X, Layers, MessageSquare, Tag, Crosshair, Monitor, Code,
    Smartphone, Zap, Shield, Search, PenTool, ShoppingCart, Database, BarChart,
    Settings, Globe, Users, Package, LayoutDashboard, Briefcase, Layout, Edit3,
    Compass, Palette, BookOpen, Mic, Flag, RefreshCcw, Rocket
} from 'lucide-react';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import MarqueeText from '@/components/Sections/MarqueeText';

export default function ServiceDetails({ data }) {
    useEffect(() => {
        window.scrollTo(0, 0);
    }, [data]);

    // This lookup matches string references like icon: "LayoutDashboard" to the Lucide element
    const iconMap = {
        Hexagon, X, Layers, MessageSquare, Tag, Crosshair, Monitor, Code, Smartphone,
        Zap, Shield, Search, PenTool, ShoppingCart, Database, BarChart, Settings,
        Globe, Users, Package, LayoutDashboard, Briefcase, Layout, Edit3,
        Compass, Palette, BookOpen, Mic, Flag, RefreshCcw, Rocket
    };

    const getIcon = (icon) => {
        const IconComponent = iconMap[icon];
        return IconComponent ? <IconComponent size={28} /> : <Zap size={28} />;
    };

    if (!data) return null;

    return (
        <div className="font-sans bg-white min-h-screen">
            <Navbar />

            {/* 1. HERO SECTION */}
            <section className="px-6 md:px-16 pt-32 lg:pt-42 pb-10 text-black font-sans">
                <div className="max-w-[1700px] mx-auto flex flex-col lg:flex-row lg:justify-between items-start gap-12 lg:gap-16 pt-0 lg:pt-10">

                    {/* Left Side Content */}
                    <div className="flex-1 min-w-[320px] max-w-[950px] flex flex-col items-start">
                        <h1 className="text-4xl md:text-5xl lg:text-6xl font-semibold tracking-tight leading-[1.08] text-black w-full">
                            <span className="text-[14px] font-medium text-black mr-8 lg:mr-16 inline-block transform tracking-tight leading-[1.10] -translate-y-1">
                                <span className="w-1.5 h-1.5 bg-black rounded-full inline-block mr-3 mb-0.5"></span>
                                {data.hero?.subtitle}
                            </span>
                            {data.hero?.title}
                        </h1>
                        <div className="mt-12">
                            <Link href="/contact" className="bg-[#D4FF59] hover:bg-black hover:text-white transition-all duration-300 text-black px-8 py-3.5 rounded-full flex items-center gap-2 font-bold text-sm shadow-md">
                                Get Started <ArrowUpRight size={18} />
                            </Link>
                        </div>
                    </div>

                    {/* Right Side Content (Capabilities Checklist) */}
                    <div className="flex-shrink-0 lg:w-[400px]">
                        <h4 className="text-[13px] text-gray-800 font-medium tracking-[0.12em] mb-5 lg:mb-5  whitespace-nowrap">
                            {data.capabilities?.listTitle || "Our Capabilities"}
                        </h4>
                        <ul className="space-y-2">
                            {(data.capabilities?.items || []).map((item, idx) => (
                                <li key={idx} className="flex items-center gap-3 py-0 whitespace-nowrap">
                                    <div className="w-6 h-6 bg-black rounded-full flex items-center justify-center flex-shrink-0">
                                        <svg width="12" height="12" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                                            <path d="M20 6L9 17L4 12" stroke="white" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
                                        </svg>
                                    </div>
                                    <span className="text-base lg:text-[18px] font-medium text-[#1a1a1a]">{item}</span>
                                </li>
                            ))}
                        </ul>
                    </div>

                </div>
            </section>

            {/* 2. FAVOURITE PROJECTS SECTION */}
            {data.projects?.items?.length > 0 && (
                <section className="px-6 md:px-16 py-20 bg-[#fbfbfb] overflow-hidden">
                    <div className="max-w-[1700px] mx-auto">
                        <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-16 gap-6">
                            <h2 className="text-4xl text-black md:text-5xl lg:text-6xl font-medium tracking-tight max-w-2xl leading-[1.05]">
                                {data.projects.title || "Our favourite Projects"}
                            </h2>
                            <Link href="/portfolio" className="bg-[#D4FF59] text-black px-6 py-3 rounded-full flex items-center gap-2 font-bold text-sm hover:bg-black hover:text-white transition-all shadow-lg">
                                View our work <ArrowUpRight size={18} />
                            </Link>
                        </div>
                        <div className="flex overflow-x-auto gap-8 pb-12 scrollbar-hide snap-x">
                            {data.projects.items.map((project) => (
                                <div key={project.id} className="w-[85vw] md:w-[450px] lg:w-[550px] flex-shrink-0 group cursor-pointer snap-start">
                                    <div className="w-full aspect-[5/3] rounded-[2rem] overflow-hidden mb-6 bg-gray-200">
                                        <img src={project.image} alt={project.title} className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110" />
                                    </div>
                                    <div className="flex items-center gap-2 text-sm font-medium text-gray-600 mb-2">
                                        <span>{project.year || "2024"}</span>
                                        <span className="w-1.5 h-1.5 bg-gray-300 rounded-full"></span>
                                        <span>{project.client || "Featured Client"}</span>
                                    </div>
                                    <h3 className="text-2xl md:text-3xl lg:text-3xl font-semibold tracking-tight leading-tight text-black">
                                        {project.title}
                                    </h3>
                                </div>
                            ))}
                        </div>
                    </div>
                </section>
            )}

            {/* 3. TECHNOLOGIES */}
            {data.technologies?.items?.length > 0 && (
                <section className="px-6 md:px-16 py-24 bg-white overflow-hidden">
                    <div className="w-full mx-auto">
                        <h2 className="text-3xl md:text-4xl lg:text-5xl font-medium tracking-tight mb-14 max-w-4xl text-black">
                            {data.technologies.title || "We use the latest technologies available to create timeless designs."}
                        </h2>
                        <div className="relative overflow-hidden w-full py-4">
                            <style jsx>{`
                                @keyframes marquee-rtl {
                                    0% { transform: translateX(0%); }
                                    100% { transform: translateX(-50%); }
                                }
                                .animate-marquee-rtl {
                                    animation: marquee-rtl 30s linear infinite;
                                }
                                .animate-marquee-rtl:hover {
                                    animation-play-state: paused;
                                }
                            `}</style>
                            <div className="animate-marquee-rtl gap-6 md:gap-10 flex whitespace-nowrap w-max">
                                {[...data.technologies.items, ...data.technologies.items].map((tech, idx) => (
                                    <div key={idx} className="bg-[#f3f3f3] rounded-2xl p-6 md:p-8 flex flex-col items-center justify-center gap-3 min-w-[180px] md:min-w-[240px] h-24 md:h-32 hover:bg-gray-100 transition-all cursor-pointer flex-shrink-0 group shadow-sm border border-gray-100/50">
                                        <img src={`https://cdn.simpleicons.org/${tech.slug || tech.name.toLowerCase().replace(/\\s+/g, '')}`} alt={tech.name} className="max-h-9 md:max-h-12 w-auto object-contain transition-all duration-300 filter grayscale brightness-0 group-hover:filter-none" />
                                        <span className="text-[11px] font-semibold tracking-wide text-gray-500 uppercase text-center leading-tight">{tech.name}</span>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>
                </section>
            )}

            {/* 4. SERVICES GRID */}
            {data.hero?.subservices?.length > 0 && (
                <section className="px-6 md:px-16 py-24 bg-black text-white">
                    <div className="max-w-[1400px] mx-auto">
                        {/* Header Section */}
                        <div className="flex flex-col lg:flex-row justify-between items-start lg:items-end mb-24 gap-12">
                            <div className="flex flex-col items-start gap-6">
                                {/* Subtitle */}
                                <div className="flex items-center gap-3">
                                    <span className="w-1.5 h-1.5 bg-white rounded-full"></span>
                                    <span className="text-[15px] text-gray-200">What we can help you with</span>
                                </div>
                                {/* Main Title */}
                                <h2 className="text-4xl md:text-5xl lg:text-[56px] font-medium tracking-tight leading-[1.1] max-w-3xl text-white">
                                    {data.cms?.title || "Brand experts that can help you design a brand you're proud of"}
                                </h2>
                            </div>
                            {/* CTA Button */}
                            <Link
                                href="/contact"
                                className="bg-[#D4FF59] hover:bg-[#c4f045] transition-colors text-black px-6 py-3 rounded-full flex items-center gap-3 font-medium text-[15px]"
                            >
                                Get in touch today
                                <span className="bg-black/5 rounded-full p-0.5">
                                    <ArrowUpRight size={18} strokeWidth={2.5} />
                                </span>
                            </Link>
                        </div>

                        {/* Grid Section */}
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-12 gap-y-12">
                            {data.hero.subservices.map((sub) => (
                                <div
                                    key={sub.id}
                                    className="flex flex-col items-start border-b border-white/10 pb-12 group"
                                >
                                    {/* Icon & Title Row */}
                                    <div className="flex items-center gap-4 mb-4">
                                        <div className="bg-[#D4FF59] text-black rounded-xl flex items-center justify-center w-11 h-11 shrink-0">
                                            {getIcon(sub.icon)}
                                        </div>
                                        <h3 className="text-2xl md:text-[26px] font-medium tracking-tight">
                                            {sub.name}
                                        </h3>
                                    </div>
                                    {/* Description */}
                                    <p className="text-white leading-relaxed text-[15px] md:text-base pr-4">
                                        {sub.description}
                                    </p>
                                </div>
                            ))}
                        </div>
                    </div>
                </section>
            )}

            <MarqueeText />

        </div>
    );
}