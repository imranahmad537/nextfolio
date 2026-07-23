// "use client";

// import { useState, useMemo } from "react";
// import Image from "next/image";

// const categories = [
//     { label: "explore all", key: "all", count: 47 },
//     { label: "fashion", key: "fashion", count: 8 },
//     { label: "fitness & sport", key: "fitness", count: 3 },
//     { label: "education", key: "education", count: 4 },
//     { label: "health", key: "health", count: 5 },
//     { label: "property", key: "property", count: 10 },
//     { label: "corporate", key: "corporate", count: 6 },
//     { label: "food & drink", key: "food", count: 6 },
//     { label: "agency", key: "agency", count: 10 },
//     { label: "ecommerce", key: "ecommerce", count: 18 },
//     { label: "b2b", key: "b2b", count: 23 },
//     { label: "b2c", key: "b2c", count: 14 },
//     { label: "shopify", key: "shopify", count: 6 },
//     { label: "archive", key: "archive", count: 19 },
// ];

// const projects = [
//     {
//         id: 1,
//         title: "G-N Project",
//         category: "agency",
//         imageUrl: "/image_f35714.jpg", // Referenced image
//     },
//     {
//         id: 2,
//         title: "Project Two",
//         category: "ecommerce",
//         imageUrl: "/image_f35714.jpg",
//     },
// ];

// export default function WorkPage() {
//     const [activeCategory, setActiveCategory] = useState("all");

//     const filteredProjects = useMemo(() => {
//         if (activeCategory === "all") return projects;
//         return projects.filter((p) => p.category === activeCategory);
//     }, [activeCategory]);

//     return (
//         <main className="w-full min-h-screen bg-white px-6 md:px-16 py-15 font-sans">
//             {/* 1. Header with Dot */}
//             <section className="w-full bg-white text-black py-10 px-6 md:px-16 mx-auto rounded-t-[3rem]">
//                 <div className="w-full max-w-[1900px] mx-auto flex flex-col gap-20 md:gap-24">
//                     <div className="flex justify-center text-center">
//                         <h1 className="text-4xl md:text-6xl lg:text-[5rem] font-medium text-black tracking-tight leading-[1.05]">
//                             No Fluff, <br />
//                             Just Results.
//                         </h1>
//                     </div>
//                 </div>
//             </section>

//             {/* <div className="flex items-center gap-2 mb-12">
//                 <span className="w-1.5 h-1.5 rounded-full bg-black" />
//                 <span className="text-sm font-medium">Our Work</span>
//             </div> */}

//             {/* 2. Centered Categories Filter */}
//             <div className="flex flex-wrap justify-center items-baseline gap-x-8 gap-y-4 mb-10 max-w-6xl mx-auto">
//                 {categories.map((cat) => {
//                     const isActive = activeCategory === cat.key;
//                     return (
//                         <button
//                             key={cat.key}
//                             onClick={() => setActiveCategory(cat.key)}
//                             className={`group flex items-start gap-1 transition-colors duration-300 ${isActive ? "text-black" : "text-gray-300 hover:text-gray-400"
//                                 }`}
//                         >
//                             <span className="text-2xl md:text-3xl font-medium tracking-tight">
//                                 {cat.label}
//                             </span>
//                             {/* <span className="text-[10px] md:text-xs font-bold mt-2">
//                                 {cat.count}
//                             </span> */}
//                         </button>
//                     );
//                 })}
//             </div>

//             {/* 3. Project Grid Section */}
//             <div className="grid grid-cols-1 md:grid-cols-2 gap-10 mx-20 items-center ">

//                 {/* Left Column - Large Image */}
//                 <div className="w-full">
//                     {filteredProjects[0] && (
//                         <div className="relative overflow-hidden rounded-[2.5rem] aspect-[4/3] md:aspect-[5/4] bg-gray-100">
//                             <Image
//                                 src={filteredProjects[0].imageUrl}
//                                 alt={filteredProjects[0].title}
//                                 fill
//                                 className="object-cover"
//                             />
//                         </div>
//                     )}
//                 </div>

//                 {/* Right Column - Testimonial + Second Project */}
//                 <div className="flex flex-col gap-12">
//                     {/* Testimonial Card */}
//                     <div className="pt-4 pr-10">
//                         <div className="mb-6 text-black">
//                             <svg width="30" height="30" viewBox="0 0 24 24" fill="currentColor">
//                                 <path d="M14.017 21v-7.391c0-5.704 3.731-9.57 8.983-10.609l.995 2.151c-2.432.917-3.995 3.638-3.995 5.849h4v10h-9.983zm-14.017 0v-7.391c0-5.704 3.748-9.57 9-10.609l.996 2.151c-2.433.917-3.996 3.638-3.996 5.849h3.983v10h-9.983z" />
//                             </svg>
//                         </div>
//                         <h2 className="text-2xl md:text-3xl font-medium leading-tight mb-8">
//                             Your company shows great design which is important for us at Apple
//                         </h2>
//                         <div className="flex items-center gap-4">
//                             <div className="w-12 h-12 bg-[#D1FF70] rounded-xl flex items-center justify-center font-bold text-xl">
//                                 D
//                             </div>
//                             <div className="text-sm">
//                                 <p className="font-bold">Daniel Morrison</p>
//                                 <p className="text-gray-500">Apple</p>
//                             </div>
//                         </div>
//                     </div>

//                     {/* Second Project (Small Card) */}
//                     {filteredProjects[1] && (
//                         <div className="relative overflow-hidden rounded-[2.5rem] aspect-[4/3] bg-gray-100">
//                             <Image
//                                 src={filteredProjects[1].imageUrl}
//                                 alt={filteredProjects[1].title}
//                                 fill
//                                 className="object-cover"
//                             />
//                         </div>
//                     )}
//                 </div>
//             </div>
//         </main>
//     );
// }
"use client";

import { useState, useMemo } from "react";
import Image from "next/image";

// Refined categories tailored to your specific project list
const categories = [
    { label: "explore all", key: "all", count: 11 },
    { label: "corporate", key: "corporate", count: 2 },
    { label: "dashboards", key: "dashboard", count: 2 },
    { label: "education", key: "education", count: 1 },
    { label: "health & erp", key: "health", count: 1 },
    { label: "government", key: "government", count: 1 },
    { label: "artificial intel", key: "ai", count: 1 },
    { label: "ecommerce", key: "ecommerce", count: 1 },
    { label: "web apps", key: "app", count: 1 },
    { label: "food & drink", key: "food", count: 1 },
];

// Standardized unified project array
const projects = [
    {
        id: 1,
        title: "InsighBoard",
        category: "dashboard",
        imageUrl: "/bg8.avif",
        link: "https://react-dashboard-neon-eight.vercel.app",
    },
    {
        id: 2,
        title: "Daily Dish",
        category: "food",
        imageUrl: "/r.jpg",
        link: "https://imranahmad537.github.io/Recipe_app/",
    },
    {
        id: 3,
        title: "FlowTrack",
        category: "dashboard",
        imageUrl: "/bg2.jpg",
        link: "https://react-login-b50bf.web.app/main",
    },
    {
        id: 4,
        title: "SkyCast",
        category: "app",
        imageUrl: "/w.jpg",
        link: "https://imranahmad537.github.io/weather_app/",
    },
    {
        id: 5,
        title: "ICG Chemical Website",
        category: "corporate",
        imageUrl: "https://images.unsplash.com/photo-1532187863486-abf9dbad1b69?auto=format&fit=crop&q=80",
        link: "#",
    },
    {
        id: 6,
        title: "Strings Technologies Platform",
        category: "corporate",
        imageUrl: "https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&q=80",
        link: "#",
    },
    {
        id: 7,
        title: "Centralized Education Dashboard",
        category: "education",
        imageUrl: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&q=80",
        link: "#",
    },
    {
        id: 8,
        title: "Medical Equipment ERP Solution",
        category: "health",
        imageUrl: "https://images.unsplash.com/photo-1516549655169-df83a0774514?auto=format&fit=crop&q=80",
        link: "#",
    },
    {
        id: 9,
        title: "Trade Testing Board Portal",
        category: "government",
        imageUrl: "https://images.unsplash.com/photo-1450101499163-c8848c66ca85?auto=format&fit=crop&q=80",
        link: "#",
    },
    {
        id: 10,
        title: "AI Resume Analyzer",
        category: "ai",
        imageUrl: "https://images.unsplash.com/photo-1586281380349-632531db7ed4?auto=format&fit=crop&q=80",
        link: "#",
    },
    {
        id: 11,
        title: "Product Showcase Website",
        category: "ecommerce",
        imageUrl: "https://images.unsplash.com/photo-1491933382434-500287f9b54b?auto=format&fit=crop&q=80",
        link: "#",
    },
];

export default function WorkPage() {
    const [activeCategory, setActiveCategory] = useState("all");

    const filteredProjects = useMemo(() => {
        if (activeCategory === "all") return projects;
        return projects.filter((p) => p.category === activeCategory);
    }, [activeCategory]);

    // Split projects into left and right columns to maintain the masonry-like layout
    const leftColumnProjects = filteredProjects.filter((_, i) => i % 2 === 0);
    const rightColumnProjects = filteredProjects.filter((_, i) => i % 2 !== 0);

    return (
        <main className="w-full min-h-screen bg-white px-6 md:px-16 py-15 font-sans pb-24">
            {/* 1. Header */}
            <section className="w-full bg-white text-black py-10 px-6 md:px-16 mx-auto rounded-t-[3rem]">
                <div className="w-full max-w-[1900px] mx-auto flex flex-col gap-20 md:gap-24">
                    <div className="flex justify-center text-center">
                        <h1 className="text-4xl md:text-6xl lg:text-[5rem] font-medium text-black tracking-tight leading-[1.05]">
                            No Fluff, <br />
                            Just Results.
                        </h1>
                    </div>
                </div>
            </section>

            {/* 2. Centered Categories Filter */}
            <div className="flex flex-wrap justify-center items-baseline gap-x-8 gap-y-4 mb-16 max-w-6xl mx-auto">
                {categories.map((cat) => {
                    const isActive = activeCategory === cat.key;
                    // Only show the category button if there are projects in it (or if it's "all")
                    if (cat.count === 0) return null;

                    return (
                        <button
                            key={cat.key}
                            onClick={() => setActiveCategory(cat.key)}
                            className={`group flex items-start gap-1 transition-colors duration-300 ${isActive ? "text-black" : "text-gray-300 hover:text-gray-400"
                                }`}
                        >
                            <span className="text-2xl md:text-3xl font-medium tracking-tight capitalize">
                                {cat.label}
                            </span>
                            <span className="text-[10px] md:text-xs font-bold mt-2">
                                {cat.count}
                            </span>
                        </button>
                    );
                })}
            </div>

            {/* 3. Dynamic Project Grid Section */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-10 mx-auto max-w-7xl items-start">

                {/* Left Column - Large Images */}
                <div className="flex flex-col gap-10 w-full">
                    {leftColumnProjects.map((project) => (
                        <a
                            key={project.id}
                            href={project.link}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="relative overflow-hidden rounded-[2.5rem] aspect-[4/3] md:aspect-[5/4] bg-gray-100 group block"
                        >
                            {/* Note: Use standard <img> if next/image throws Unsplash domain errors, or configure next.config.js */}
                            <img
                                src={project.imageUrl}
                                alt={project.title}
                                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                            />

                            {/* Dark Gradient Overlay & Title on Hover */}
                            <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-8">
                                <span className="text-white/80 text-sm font-bold uppercase tracking-wider mb-2">
                                    {project.category}
                                </span>
                                <h3 className="text-white text-3xl font-bold">
                                    {project.title}
                                </h3>
                            </div>
                        </a>
                    ))}
                </div>

                {/* Right Column - Testimonial + Second Set of Images */}
                <div className="flex flex-col gap-12 w-full">

                    {/* Testimonial Card (Stays at the top of the right column) */}
                    <div className="pt-4 pr-10">
                        <div className="mb-6 text-black">
                            <svg width="30" height="30" viewBox="0 0 24 24" fill="currentColor">
                                <path d="M14.017 21v-7.391c0-5.704 3.731-9.57 8.983-10.609l.995 2.151c-2.432.917-3.995 3.638-3.995 5.849h4v10h-9.983zm-14.017 0v-7.391c0-5.704 3.748-9.57 9-10.609l.996 2.151c-2.433.917-3.996 3.638-3.996 5.849h3.983v10h-9.983z" />
                            </svg>
                        </div>
                        <h2 className="text-2xl md:text-3xl font-medium leading-tight mb-8">
                            Your company shows great design which is important for us at Apple
                        </h2>
                        <div className="flex items-center gap-4">
                            <div className="w-12 h-12 bg-[#D1FF70] rounded-xl flex items-center justify-center font-bold text-xl text-black">
                                D
                            </div>
                            <div className="text-sm">
                                <p className="font-bold">Daniel Morrison</p>
                                <p className="text-gray-500">Apple</p>
                            </div>
                        </div>
                    </div>

                    {/* Remaining Right Column Projects */}
                    {rightColumnProjects.map((project) => (
                        <a
                            key={project.id}
                            href={project.link}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="relative overflow-hidden rounded-[2.5rem] aspect-[4/3] bg-gray-100 group block"
                        >
                            <img
                                src={project.imageUrl}
                                alt={project.title}
                                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                            />

                            {/* Dark Gradient Overlay & Title on Hover */}
                            <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-8">
                                <span className="text-white/80 text-sm font-bold uppercase tracking-wider mb-2">
                                    {project.category}
                                </span>
                                <h3 className="text-white text-2xl font-bold">
                                    {project.title}
                                </h3>
                            </div>
                        </a>
                    ))}
                </div>
            </div>
        </main>
    );
}