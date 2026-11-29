import { ArrowUpRight } from "lucide-react";
import Link from "next/link";
import { servicesData } from "@/ServiceData/servicesData"; // Ensure this matches your path

export default async function ExpertisePreview() {
  // Directly access the keys or data from your unified service source
  const services = Object.entries(servicesData).map(([slug, data]) => ({
    slug,
    name: data.title || slug.replace("-", " "),
  }));

  return (
    <section className="bg-[#0a0a0a] text-white rounded-t-[2rem] sm:rounded-t-[3rem] lg:rounded-t-[4rem] px-4 sm:px-6 md:px-12 lg:px-16 py-10 sm:py-12 md:py-16 font-sans mt-8 sm:mt-10 overflow-hidden">
      {/* SEO HEADER */}
      <header className="grid grid-cols-1 md:grid-cols-12 gap-6 md:gap-8 mb-10 md:mb-12 items-start">
        <div className="md:col-span-3 flex items-center gap-2">
          <span className="w-1.5 h-1.5 bg-[#D4FF59] rounded-full" />
          <span className="text-xs uppercase tracking-widest text-gray-300">
            Our Expertise
          </span>
        </div>

        <div className="md:col-span-5">
          <h1 className="text-2xl sm:text-3xl md:text-3xl lg:text-4xl font-medium leading-tight">
            Web Development & Digital Solutions That Grow Your Business
          </h1>
        </div>

        <div className="md:col-span-4 flex flex-col items-start md:items-end gap-5 sm:gap-6">
          <p className="text-gray-400 text-sm sm:text-base md:text-lg md:max-w-[300px] md:text-right">
            We build modern websites, scalable systems, and digital experiences that help businesses grow online.
          </p>
          <Link
            href="/services"
            className="bg-[#D4FF59] text-black px-6 py-2.5 rounded-full flex items-center gap-2 font-bold text-sm hover:scale-105 transition"
          >
            Explore Services <ArrowUpRight size={18} />
          </Link>
        </div>
      </header>

      {/* SEO SERVICES LIST */}
      <div className="border-t border-white/10">
        {services.map((service) => (
          <Link
            key={service.slug}
            href={`/services/${service.slug}`}
            className="group border-b border-white/10 py-6 sm:py-8 md:py-10 lg:py-14 flex justify-start hover:text-[#D4FF59] transition-colors"
          >
            <h2 className="text-3xl sm:text-5xl md:text-6xl lg:text-8xl xl:text-9xl font-bold tracking-tight group-hover:translate-x-[-8px] md:group-hover:translate-x-[-12px] transition-transform break-words">
              {/* Transforms "brand-identity" or "odoo erp" to "Brand Identity" or "Odoo Erp" */}
              {service.slug
                .replace(/[-_]/g, ' ') // Optional: replaces dashes/underscores with spaces if your API names contain them
                .split(' ')
                .map(word => word.charAt(0).toUpperCase() + word.slice(1).toLowerCase())
                .join(' ')}
            </h2>
          </Link>
        ))}
      </div>
    </section>
  );
}
// "use client";
// import { ArrowUpRight } from "lucide-react";
// import Link from "next/link";

// // 👉 Replace this later with real backend API
// async function getServices() {
//   // temporary static data (SEO-friendly, server-rendered)
//   return [
//     { name: "Brand Identity", order: 1 },
//     { name: "Websites", order: 2 },
//     { name: "Ecommerce", order: 3 },
//     // { name: "Deployment", order: 4 },
//     { name: "Business ERP", order: 5 },
//   ];
// }

// export default async function ExpertisePreview() {
//   const data = await getServices();

//   const services = data
//     .sort((a, b) => a.order - b.order)
//     .map((s) => s.name);
//   const slugify = (text) =>
//     text.toLowerCase().replace(/\s+/g, "-").replace(/[^\w-]+/g, "");

//   return (
//     <section className="bg-[#0a0a0a] text-white rounded-t-4xl p-6 md:p-16 font-sans mt-10">

//       {/* SEO HEADER */}
//       <header className="grid grid-cols-1 md:grid-cols-12 gap-8 mb-12 items-start">
//         <div className="md:col-span-3 flex items-center gap-2">
//           <span className="w-1.5 h-1.5 bg-[#D4FF59] rounded-full" />
//           <span className="text-xs uppercase tracking-widest text-gray-300">
//             Our Expertise
//           </span>
//         </div>

//         <div className="md:col-span-5">
//           <h1 className="text-4xl md:text-3xl lg:text-4xl font-medium leading-tight">
//             Web Development & Digital Solutions That Grow Your Business
//           </h1>
//         </div>

//         <div className="md:col-span-4 flex flex-col items-start md:items-end gap-6">
//           <p className="text-gray-400 text-base md:text-lg max-w-[300px]">
//             We build modern websites, scalable systems, and digital experiences
//             that help businesses grow online.
//           </p>

//           <Link
//             href="/services"
//             className="bg-[#D4FF59] text-black px-6 py-2.5 rounded-full flex items-center gap-2 font-bold text-sm hover:scale-105 transition"
//           >
//             Explore Services <ArrowUpRight size={18} />
//           </Link>
//         </div>
//       </header>

//       {/* SEO SERVICES LIST (IMPORTANT PART) */}
//       <div className="border-t border-white/10">
//         {services.map((service) => (
//           <Link
//             key={service}
//             href={`/services/${slugify(service.id)}`}
//             className="group border-b border-white/10 py-10 md:py-14 flex justify-start hover:text-[#D4FF59] transition"
//           >
//             <h2 className="text-4xl md:text-[6rem] font-bold tracking-tight group-hover:translate-x-[-8px] transition">
//               {service}
//             </h2>
//           </Link>
//         ))}
//       </div>
//     </section>
//   );
// }
// import React, { useState, useEffect } from 'react';
// import { ArrowUpRight } from 'lucide-react';
// import Link from "next/link";

// export default function ExpertisePreview() {
//   const [dbServices, setDbServices] = useState([]);
//   const defaultServices = ["Brand Identity", "Websites", "Ecommerce", "Deployement", "Bussiness ERP"];

//   useEffect(() => {
//     fetch("http://localhost:5000/api/v1/services")
//       .then((res) => res.json())
//       .then((data) => {
//         if (data.success && data.data.length > 0) {
//           // Sort by order and map to just the service object
//           const sorted = data.data.sort((a, b) => a.order - b.order);
//           setDbServices(sorted.map(s => s.name));
//         }
//       })
//       .catch((err) => console.error("Failed to fetch services:", err));
//   }, []);

//   const services = dbServices.length > 0 ? dbServices : defaultServices;

//   return (
//     <div className="bg-[#0a0a0a] text-white min-h-screen rounded-t-4xl p-6 md:p-16 font-sans mt-20">
//       {/* HEADER SECTION */}
//       <div className="grid grid-cols-1 md:grid-cols-12 gap-8 mb-24 items-start">
//         {/* Subtitle */}
//         <div className="md:col-span-3 flex items-center gap-2">
//           <span className="w-1.5 h-1.5 bg-[#D4FF59] rounded-full"></span>
//           <span className="text-xs uppercase tracking-widest font-medium text-gray-300">Our Expertise</span>
//         </div>

//         {/* Headline */}
//         <div className="md:col-span-5">
//           <h1 className="text-4xl md:text-5xl lg:text-6xl font-medium tracking-tight leading-[1.1]">
//             How we take your business to the next level
//           </h1>
//         </div>

//         {/* Description & CTA */}
//         <div className="md:col-span-4 flex flex-col items-start md:items-end gap-6 text-left md:text-right">
//           <p className="text-gray-400 text-base md:text-lg max-w-[300px]">
//             We are a Web Development agency with expertise, and we're on a mission to help you take the next step.
//           </p>
//           <Link href="/services" className="bg-[#D4FF59] hover:scale-105 transition-transform text-black px-6 py-2.5 rounded-full flex items-center gap-2 font-bold text-sm">
//             See all services <ArrowUpRight size={18} />
//           </Link>
//         </div>
//       </div>

//       {/* SERVICES SECTION */}
//       <div className="border-t border-white/10">
//         {services.map((service) => (
//           <Link
//             to={`/services/${service.toLowerCase().replace(/ /g, '-')}`}
//             key={service}
//             className="group border-b  border-white/10 py-10 md:py-15 flex justify-start pl-120  cursor-pointer hover:bg-white/[0.02] hover:text-[#D4FF59] transition-colors block"
//           >
//             <h2 className="text-5xl md:text-[7rem] lg:text-[9rem] text-center font-bold tracking-tighter leading-none transition-all duration-300 group-hover:translate-x-[-10px]">
//               {service}
//             </h2>
//           </Link>
//         ))}
//       </div>


//     </div>
//   );
// }

// // {/* FOOTER ELEMENTS */}
// //       <div className="mt-20 flex flex-col md:flex-row justify-between items-center md:items-end gap-10">
// //         {/* Testimonial Badge */}
// //         <div className="bg-white rounded-full p-1 pr-6 flex items-center gap-3 self-start">
// //           <div className="w-12 h-12 rounded-full bg-slate-900 flex items-center justify-center overflow-hidden">
// //              <div className="w-0 h-0 border-t-[6px] border-t-transparent border-l-[10px] border-l-white border-b-[6px] border-b-transparent ml-1" />
// //           </div>
// //           <div>
// //             <p className="text-black text-sm font-bold leading-none mb-0.5">Hear from Andy</p>
// //             <p className="text-gray-500 text-[10px] font-medium uppercase tracking-wider">Co-founder of Shape</p>
// //           </div>
// //         </div>

// //         {/* Interactive "Eye" Badge */}
// //         <div className="relative w-32 h-32 flex items-center justify-center">
// //           <div className="absolute inset-0 animate-[spin_10s_linear_infinite]">
// //             <svg viewBox="0 0 100 100" className="w-full h-full">
// //               <path id="curve" d="M 50, 50 m -37, 0 a 37,37 0 1,1 74,0 a 37,37 0 1,1 -74,0" fill="none" />
// //               <text className="fill-[#D4FF59] text-[9px] font-bold uppercase tracking-[0.15em]">
// //                 <textPath xlinkHref="#curve">. let's talk branding . let's talk websites . let's talk seo </textPath>
// //               </text>
// //             </svg>
// //           </div>
// //           <div className="w-20 h-20 bg-[#D4FF59] rounded-full flex items-center justify-center gap-1.5 shadow-[0_0_30px_rgba(212,255,89,0.3)]">
// //             <div className="w-3 h-4 bg-black rounded-full relative overflow-hidden">
// //               <div className="w-1 h-1 bg-white rounded-full absolute top-1 left-1" />
// //             </div>
// //             <div className="w-3 h-4 bg-black rounded-full relative overflow-hidden">
// //               <div className="w-1 h-1 bg-white rounded-full absolute top-1 left-1" />
// //             </div>
// //           </div>
// //         </div>
// //       </div>