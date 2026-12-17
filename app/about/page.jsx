import Hero from "@/components/about/Hero";
import AboutIntro from "@/components/about/AboutIntro";
import Stats from "@/components/about/Stats";
import CareerJourney from "@/components/about/CareerJourney";
import Vision from "@/components/about/Vision";
// import LifeStyle from "@/components/about/LifeStyle";
import Reviews from "@/components/about/Reviews";
import Awards from "@/components/about/Awards";

export default function AboutPage() {
    return (
        <div className=" bg-white font-poppins text-black min-h-screen overflow-x-hidden pt-25">

            <Hero />
            <AboutIntro />
            <Stats />
            {/* <CareerJourney /> */}
            <Vision />
            {/* <LifeStyle /> */}
            <Reviews />
            {/* <Awards /> */}
        </div>
    );
}
// "use client"
// import React from 'react';
// import { ArrowUpRight, ArrowDownRight, Play, Zap, Coffee, Globe, Shield } from 'lucide-react';
// import { Link } from 'react-router-dom';
// import CareerJourney from './CareerJourney';

// export default function About() {
//     // --- Data Definitions ---
//     const stats = [
//         { title: "Completed Projects", value: "50+" },
//         { title: "Client Satisfaction", value: "100%" },
//         { title: "Global Certifications", value: "3+" },
//         { title: "Cups of Coffee", value: "2.4k" }
//     ];

//     const laurels = [
//         { rating: "5.0", stars: "★★★★★", source: "Certiport", sub: "Global Certification" },
//         { rating: "Top 1%", stars: "🏆", source: "CertNexus", sub: "Cyber Security Elite" },
//         { rating: "Verified", stars: "✅", source: "Pearson", sub: "Vue Network" },
//         { rating: "Instructor", stars: "🎓", source: "Educator", sub: "Mentoring" }
//     ];

//     const reviews = [
//         { color: "bg-[#f5f5f5]", stars: "★★★★★", text: "Imran built an astoundingly fast and scalable platform using the MERN stack. His attention to detail and security-first mindset gave us incredible peace of mind. Highly recommend his services!", author: "Ali Khan", role: "Startup Founder" },
//         { color: "bg-[#f5f5f5]", stars: "★★★★★", text: "Working with Imran was a breeze. He translated our complex business requirements into a sleek, highly functional web app. The performance optimizations he implemented were world-class.", author: "Sarah Jenkins", role: "Tech Lead" },
//         { color: "bg-[#f5f5f5]", stars: "★★★★★", text: "Not only is he a brilliant full-stack developer, but his understanding of cybersecurity meant our e-commerce platform launched without a single vulnerability flagged in our audit.", author: "David Wallace", role: "E-Commerce Director" },
//     ];

//     const awards = [
//         { title: "Security Excellence.", date: "Sep 25, 2023", project: "E-Commerce Build.", color: "bg-[#FF5C39]", text: "text-white" },
//         { title: "Performance Award.", date: "Oct 12, 2023", project: "SRE Platform.", color: "bg-[#91D8E4]", text: "text-black" },
//         { title: "UX/UI Honors.", date: "Jan 15, 2024", project: "Global Dash.", color: "bg-[#D4FF59]", text: "text-black" },
//         { title: "Mobile Excellence.", date: "Mar 02, 2024", project: "Fitness App.", color: "bg-[#000000]", text: "text-white" },
//         { title: "Site of the Day.", date: "Apr 22, 2024", project: "EdTech Portal.", color: "bg-[#FF3366]", text: "text-white" }
//     ];

//     const projects = [
//         { title: "MERN PLATFORM", img: "/edp.png" },
//         { title: "CYBER SECURITY", img: "/fgc2.png" },
//         { title: "ECOMMERCE", img: "/recipe.PNG" },
//         { title: "PORTFOLIO", img: "/td.PNG" },
//     ];



//     const bentoItems = [
//         { type: "image", title: "Digital World", subtitle: "Always exploring new tech frontiers", img: "/bg1.jpeg", size: "md:col-span-2 md:row-span-2", accent: "#D4FF59" },
//         { type: "image", title: "Coffee & Code", subtitle: "The fuel behind every build", img: "/bg3.jpg", size: "md:col-span-1 md:row-span-1", accent: "#fff" },
//         { type: "stat", title: "50+", subtitle: "Projects shipped globally", size: "md:col-span-1 md:row-span-1", color: "bg-[#D4FF59]", accent: "#000" },
//         { type: "image", title: "Global Perspective", subtitle: "Inspired by diverse cultures", img: "/bg4.webp", size: "md:col-span-1 md:row-span-2", accent: "#D4FF59" },
//         { type: "image", title: "Cyber Research", subtitle: "White-hat mindset, always learning", img: "/bg2.jpg", size: "md:col-span-1 md:row-span-1", accent: "#fff" },
//     ];

//     const logos = [
//         "/string.jfif",
//         "/navttc2.PNG",
//         "/smit.png",
//         "/certiport.webp",
//         "/nccs.png",
//         "/pearson.svg",
//         "/pm.png",
//         "/certnexus.png",
//         "/fgc.jpg",
//     ];

//     const getHobbyIcon = (icon) => {
//         switch (icon) {
//             case 'Zap': return <Zap className="text-black" size={32} />;
//             case 'Coffee': return <Coffee className="text-black" size={32} />;
//             case 'Globe': return <Globe className="text-white" size={32} />;
//             case 'Shield': return <Shield className="text-black" size={32} />;
//             default: return <Play size={32} />;
//         }
//     };

//     return (
//         <div className="font-['Poppins'] bg-white text-black min-h-screen overflow-x-hidden pt-25">


//             {/* 1. HERO & ABOUT SECTION */}
//             <section className="w-full bg-white text-black py-10 px-6 md:px-16 mx-auto rounded-t-[3rem]">
//                 <div className="w-full max-w-[1900px] mx-auto flex flex-col gap-20 md:gap-24">
//                     <div className="flex justify-center text-center">
//                         <h1 className="text-4xl md:text-6xl lg:text-[5rem] font-medium text-black tracking-tight leading-[1.05]">
//                             Meet the developer, <br />
//                             Focused on your Success
//                         </h1>
//                     </div>


//                 </div>
//             </section>

//             {/* 5. EXPERTISE & APPROACH */}
//             <section className="w-full bg-white text-black py-10 px-6 md:px-16 mx-auto">
//                 <div className="w-full max-w-[1600px] mx-auto flex flex-col gap-16">
//                     <div className="flex justify-center">
//                         <div className="inline-flex items-center gap-2 bg-[#D4FF59]  transition-all duration-300 text-black px-8 py-3 rounded-full font-medium text-[11px] uppercase tracking-[0.2em] shadow-sm cursor-pointer group">
//                             Learn about us
//                             <ArrowDownRight size={16} className="group-hover:translate-x-1 group-hover:translate-y-1 transition-transform" />
//                         </div>
//                     </div>

//                     <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-24 items-start mt-8">
//                         <div className="lg:col-span-12 xl:col-span-7 flex flex-col items-start translate-y-2">
//                             <h2 className="text-4xl md:text-5xl lg:text-[2.8rem] font-medium tracking-tight leading-[1.15]   text-black max-w-[950px] ">
//                                 <span className="text-[14px]  font-medium text-black mr-30 inline-block transform tracking-tight leading-[1.1] -translate-y-1">
//                                     <span className="w-1.5 h-1.5 bg-black  rounded-full inline-block mr-3 mb-0.5"></span>
//                                     About us
//                                 </span>
//                                 Expert full-stack developer and cyber security specialist building resilient, high-performance web applications
//                             </h2>
//                         </div>

//                         <div className="lg:col-span-12 xl:col-span-5 ">
//                             <div className="text-[18px] md:text-[16px] text-black leading-relaxed font-light flex flex-col gap-3">
//                                 <p>
//                                     I am a globally certified professional specializing in the <span className="px-1.5 py-0.5 bg-gray-100/80 rounded font-semibold text-black inline-block">MERN Stack</span> and <span className="px-1.5 py-0.5 bg-gray-100/80 rounded font-semibold text-black inline-block">Cyber Security</span>, dedicated to delivering secure and scalable digital solutions.
//                                 </p>
//                                 <p>
//                                     With over a decade of dedication to technical excellence, I ensure every project is built with a security-first mindset, offering creative talent, industry knowledge and extremely high standards.
//                                 </p>
//                                 <p>
//                                     I work with ambitious businesses to tailor services to suit their specific needs. My preferred technology stack for building modern web applications is the <span className="px-1.5 py-0.5 bg-gray-100/80 rounded font-semibold text-black inline-block">MERN Stack</span> combined with robust security protocols.
//                                 </p>
//                             </div>
//                         </div>
//                     </div>
//                 </div>
//             </section>

//             {/* 4. STATISTICS */}
//             <section className="bg-white text-black py-20 mb-10 ">
//                 <div className="px-6 md:px-16 max-w-[1900px] mx-auto">
//                     <div className="max-w-[1700px] mx-auto grid grid-cols-2 md:grid-cols-4 gap-12 md:gap-16 items-center border-b border-gray-100 pb-20">
//                         {stats.map((stat, idx) => (
//                             <div key={idx} className="flex flex-col items-center text-center group">
//                                 <div className="flex items-start gap-2 mb-6">
//                                     <span className="text-[20px] font-medium text-gray-900">{stat.title}</span>
//                                 </div>
//                                 <span className="text-6xl md:text-7xl lg:text-[6.5rem] font-medium tracking-tighter leading-none mb-6 text-black transition-transform group-hover:-translate-y-2 duration-500">
//                                     {stat.value}
//                                 </span>
//                                 <p className="text-xs md:text-[13px] text-gray-500 leading-relaxed max-w-[240px] font-light">
//                                     Delivering high-performance digital solutions with meticulous attention to detail.
//                                 </p>
//                             </div>
//                         ))}
//                     </div>
//                 </div>
//             </section>

//             {/* CAREER JOURNEY — Experience Cards Image Layout */}
//             <CareerJourney />


//             {/* 2. VISION & CULTURE SECTION */}
//             <section className="w-full bg-white text-black py-24 px-6 md:px-16 mx-auto">
//                 <div className="w-full max-w-[2000px] mx-auto grid grid-cols-1 lg:grid-cols-2 gap-20 items-stretch">

//                     <div className="relative group flex justify-center lg:justify-start">
//                         <div className="w-full max-w-[680px] h-full overflow-hidden rounded-[3rem] rounded-br-[8rem] shadow-2xl relative min-h-[500px]">
//                             <img
//                                 src="/myprofile.jpeg"
//                                 alt="Vision Image"
//                                 className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110"
//                             />
//                             <div className="absolute inset-0 bg-black/5 group-hover:bg-transparent transition-colors duration-500"></div>
//                         </div>
//                     </div>

//                     <div className="flex flex-col items-start justify-center gap-6 h-full">
//                         <div className="flex items-center gap-2">
//                             <span className="w-1.5 h-1.5 bg-black rounded-full"></span>
//                             <span className="text-[13px] font-semibold tracking-[0.2em] text-black">
//                                 My Vision
//                             </span>
//                         </div>

//                         <h2 className="text-4xl md:text-5xl lg:text-5xl xl:text-6xl font-medium tracking-tight leading-[1.05] text-black">
//                             Building high-performance software while ensuring security at every step.
//                         </h2>

//                         <p className="text-lg md:text-[20px] text-black leading-relaxed font-light">
//                             I produce good work for good people, with the focus on ensuring the client's success throughout the full process. Building trust through technical excellence often leads to long-term partnerships and shared growth.
//                         </p>

//                         <div className="w-full bg-[#D4FF59] p-8 md:p-12 rounded-[2.5rem] flex flex-col gap-10 relative mt-4 shadow-sm">
//                             <div className="flex flex-col gap-6">
//                                 <div className="flex gap-1">
//                                     <span className="w-2 h-2 bg-black rounded-full"></span>
//                                     <span className="w-2 h-2 bg-black rounded-full"></span>
//                                 </div>
//                                 <p className="text-xl md:text-[1.7rem] font-medium text-black leading-tight tracking-tight">
//                                     My vision has always been to look after the clients I work with, but to also look after the code security just as much. That will get the best results for everyone.
//                                 </p>
//                             </div>

//                             <div className="flex items-center gap-4">
//                                 <div className="w-15 h-15 rounded-full overflow-hidden border-2 border-white/50 shadow-sm">
//                                     <img src="/myprofile.jpeg" alt="Imran Profile" className="w-full h-full object-cover" />
//                                 </div>
//                                 <div className="flex flex-col gap-0.5">
//                                     <span className="font-semibold text-black text-[15px] uppercase tracking-wider">Imran Ahmad</span>
//                                     <span className="text-gray-800 text-[13px] tracking-[0.1em] font-medium">Full Stack Developer</span>
//                                 </div>
//                             </div>
//                         </div>

//                         <div className="mt-4 flex w-full justify-end">
//                             <Link to="/#contact" className="inline-flex items-center gap-3 bg-black text-white px-8 py-3.5 rounded-full font-medium text-[11px] uppercase tracking-[0.2em] hover:bg-[#D4FF59] hover:text-black transition-all duration-500 group shadow-lg">
//                                 Learn about my work
//                                 <ArrowUpRight size={16} className="group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
//                             </Link>
//                         </div>
//                     </div>
//                 </div>
//             </section>

//             {/* LIFESTYLE — Premium Bento Grid */}
//             <section className="w-full bg-[#f7f7f5] py-28 px-6 md:px-16">
//                 <div className="w-full max-w-[1700px] mx-auto flex flex-col gap-14">

//                     {/* Header */}
//                     <div className="flex flex-col md:flex-row md:items-end justify-between gap-8">
//                         <div>
//                             <div className="flex items-center gap-2 mb-5">
//                                 <span className="w-1.5 h-1.5 bg-black rounded-full"></span>
//                                 <span className="text-[11px] font-bold tracking-[0.3em] uppercase text-black/40">Lifestyle</span>
//                             </div>
//                             <h2 className="text-5xl md:text-7xl font-medium tracking-tighter leading-[0.85] text-black">
//                                 Beyond<br />
//                                 <span className="text-black/20 italic">the Code.</span>
//                             </h2>
//                         </div>
//                         <p className="text-black/40 text-base max-w-[280px] font-light leading-relaxed">
//                             The best engineers are lifelong students of the world, not just the screen.
//                         </p>
//                     </div>

//                     {/* Bento Grid — explicit placement to ensure 4 photos + 1 stat */}
//                     <div className="grid grid-cols-12 gap-4" style={{ gridTemplateRows: '280px 280px' }}>

//                         {/* 1. Hero — col 1-6, rows 1-2 */}
//                         <div className="col-start-1 col-end-7 row-start-1 row-end-3 relative overflow-hidden rounded-[2rem] group cursor-pointer shadow-xl">
//                             <img
//                                 src="https://images.unsplash.com/photo-1498050108023-c5249f4df085?q=80&w=1600&auto=format&fit=crop"
//                                 alt="Developer at work"
//                                 className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
//                             />
//                             <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/10 to-transparent"></div>
//                             <div className="absolute top-6 left-6">
//                                 <span className="bg-[#D4FF59] text-black text-[10px] font-black uppercase tracking-widest px-3 py-1.5 rounded-full">01</span>
//                             </div>
//                             <div className="absolute bottom-8 left-8 right-8 text-white">
//                                 <h3 className="text-3xl font-bold tracking-tight leading-tight mb-2">Digital Craft</h3>
//                                 <p className="text-white/60 text-sm font-light">Turning ideas into high-performance reality, every single day.</p>
//                             </div>
//                         </div>

//                         {/* 2. Stat card — col 7-10, row 1 */}
//                         <div className="col-start-7 col-end-10 row-start-1 row-end-2 bg-[#D4FF59] rounded-[2rem] flex flex-col justify-between p-8 group hover:-translate-y-1 transition-transform duration-300">
//                             <span className="text-[10px] font-black tracking-[0.3em] uppercase text-black/40">Satisfied Clients</span>
//                             <div>
//                                 <div className="text-6xl font-black tracking-tighter text-black">100%</div>
//                                 <p className="text-[11px] font-bold uppercase tracking-widest text-black/50 mt-1">Global satisfaction</p>
//                             </div>
//                         </div>

//                         {/* 3. Portrait photo — col 10-13, rows 1-2 */}
//                         <div className="col-start-10 col-end-13 row-start-1 row-end-3 relative overflow-hidden rounded-[2rem] group cursor-pointer shadow-lg">
//                             <img
//                                 src="https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?q=80&w=800&auto=format&fit=crop"
//                                 alt="Coffee and reading"
//                                 className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
//                             />
//                             <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/10 to-transparent"></div>
//                             <div className="absolute top-5 left-5">
//                                 <span className="bg-white/20 backdrop-blur-md text-white text-[10px] font-black uppercase tracking-widest px-3 py-1.5 rounded-full">02</span>
//                             </div>
//                             <div className="absolute bottom-6 left-6 text-white">
//                                 <h3 className="text-xl font-bold tracking-tight">Coffee &amp; Focus</h3>
//                                 <p className="text-white/50 text-xs mt-1">The ritual before every build</p>
//                             </div>
//                         </div>

//                         {/* 4. Landscape photo — col 7-10, row 2 */}
//                         <div className="col-start-7 col-end-10 row-start-2 row-end-3 relative overflow-hidden rounded-[2rem] group cursor-pointer shadow-lg">
//                             <img
//                                 src="https://images.unsplash.com/photo-1488590528505-98d2b5aba04b?q=80&w=900&auto=format&fit=crop"
//                                 alt="Technology exploration"
//                                 className="absolute inset-0 w-full h-full object-cover object-center transition-transform duration-700 group-hover:scale-110"
//                             />
//                             <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent"></div>
//                             <div className="absolute top-4 left-4">
//                                 <span className="bg-[#D4FF59] text-black text-[10px] font-black uppercase tracking-widest px-3 py-1.5 rounded-full">03</span>
//                             </div>
//                             <div className="absolute bottom-5 left-5 text-white">
//                                 <h3 className="text-lg font-bold tracking-tight">Tech Research</h3>
//                                 <p className="text-white/50 text-xs mt-0.5">Always on the frontier</p>
//                             </div>
//                         </div>

//                     </div>
//                 </div>
//             </section>


//             {/* 6. REVIEWS */}
//             <section className="px-6 md:px-16 max-w-[1900px] mx-auto mb-2 overflow-hidden py-32">
//                 <div className="flex flex-col lg:flex-row gap-12 items-center">
//                     <div className="lg:w-1/3 flex flex-col items-start min-w-[300px] z-20 bg-white pr-8">
//                         <div className="flex items-center gap-2 text-yellow-500 text-sm mb-4">
//                             <span>★★★★★</span>
//                             <span className="text-gray-500 text-xs">5.0 from verified clients</span>
//                         </div>
//                         <h2 className="text-4xl md:text-5xl font-medium tracking-tight leading-[1.1] mb-8">
//                             People love my work, and I love building for them
//                         </h2>
//                         <button className="bg-[#D4FF59] hover:bg-[#c6f846] transition-colors text-black px-6 py-2.5 rounded-full flex items-center gap-2 font-bold text-sm shadow-[2px_2px_0_0_#000]">
//                             Read more Reviews <ArrowUpRight size={18} />
//                         </button>
//                     </div>

//                     <div className="lg:w-2/3 relative w-full overflow-hidden py-4">
//                         <div className="absolute left-0 top-0 h-full w-24 z-10 pointer-events-none bg-gradient-to-r from-white to-transparent" />
//                         <div className="animate-marquee gap-6 flex items-stretch">
//                             {[...reviews, ...reviews, ...reviews].map((review, idx) => (
//                                 <div key={idx} className={`${review.color} p-8 md:p-10 rounded-[3rem] w-[350px] h-[350px] md:w-[450px] md:h-[450px] flex flex-col justify-between flex-shrink-0 cursor-grab active:cursor-grabbing hover:shadow-lg transition-all`}>
//                                     <div>
//                                         <div className="text-2xl tracking-widest mb-6">{review.stars}</div>
//                                         <p className="text-lg md:text-xl leading-relaxed tracking-tight mb-12">
//                                             {review.text}
//                                         </p>
//                                     </div>
//                                     <div className="flex items-center gap-4">
//                                         <div className="w-10 h-10 rounded-lg bg-[#D4FF59] flex items-center justify-center font-bold text-xl uppercase">
//                                             {review.author[0]}
//                                         </div>
//                                         <div className="flex flex-col">
//                                             <span className="font-bold text-sm">{review.author}</span>
//                                             <span className="text-xs text-gray-500">{review.role}</span>
//                                         </div>
//                                     </div>
//                                 </div>
//                             ))}
//                         </div>
//                     </div>
//                 </div>
//             </section>



//             {/* 7. AWARDS */}
//             <section className="mb-32 overflow-hidden pt-20 border-t border-gray-100">
//                 <div className="px-6 md:px-16 max-w-[1900px] mx-auto flex flex-col md:flex-row justify-between items-start md:items-end mb-16 gap-6">
//                     <div>
//                         <div className="flex items-center gap-2 mb-4">
//                             <span className="w-1.5 h-1.5 bg-black rounded-full"></span>
//                             <span className="text-sm font-medium">I don't pay for awards</span>
//                         </div>
//                         <h2 className="text-4xl md:text-5xl font-medium tracking-tight max-w-lg leading-[1.1]">
//                             I win global certifications and get recognised for my expertise
//                         </h2>
//                     </div>
//                     <button className="bg-[#D4FF59] hover:bg-[#c6f846] transition-colors text-black px-6 py-2.5 rounded-full flex items-center gap-2 font-bold text-sm shadow-[2px_2px_0_0_#000]">
//                         You could be next <ArrowUpRight size={18} />
//                     </button>
//                 </div>

//                 <div className="relative w-full overflow-hidden py-10">
//                     <div className="animate-marquee gap-8 flex items-stretch" style={{ animationDirection: 'reverse', animationDuration: '45s' }}>
//                         {[...awards, ...awards, ...awards].map((award, idx) => (
//                             <div key={idx} className={`w-[260px] h-[340px] md:w-[300px] md:h-[400px] rounded-3xl ${award.color} ${award.text} p-2 flex flex-col flex-shrink-0 shadow-lg hover:!-translate-y-4 transition-transform duration-500 cursor-pointer`}>
//                                 <div className="border-2 border-current rounded-2xl w-full h-full p-6 flex flex-col justify-between opacity-80">
//                                     <div className="text-4xl font-bold font-serif opacity-50">W.</div>
//                                     <div>
//                                         <h3 className="text-2xl font-bold mb-2 tracking-tight">{award.title}</h3>
//                                         <div className="text-sm opacity-80">{award.date}</div>
//                                         <div className="text-sm mt-4 font-medium">{award.project}</div>
//                                     </div>
//                                 </div>
//                             </div>
//                         ))}
//                     </div>
//                 </div>
//             </section>

//         </div>
//     );
// }
