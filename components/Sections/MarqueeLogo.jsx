"use client";

import React from "react";

const logos = [
    "/string.jfif", "/navttc2.PNG", "/smit.png", "/CHFI_ECC.png", "/certiport.webp",
    "/nccs.png", "/pseb.jpeg", "/pearson.svg", "/pm.png",
    "/certnexus.png", "/fgc.jpg", "edwardes.png", "/kpitb3.jpeg"
];

const LogoMarquee = () => {
    return (
        <section className="w-full bg-white py-15 overflow-hidden">
            <style jsx global>{`
        @keyframes marquee-rtl {
          0% { transform: translateX(0); }
          100% { transform: translateX(-50%); }
        }
        .animate-marquee-rtl {
          animation: marquee-rtl 30s linear infinite;
        }
      `}</style>

            {/* Bold, Black, and Expanded Heading */}
            <div className="max-w-7xl mx-auto px-6 mb-16 text-center">
                <h3 className="text-xl md:text-3xl font-bold text-black uppercase tracking-tight">
                    Experience & Recognition
                </h3>
                <div className="mt-3 h-[2px] w-20 bg-[#D4FF59] mx-auto" />
            </div>

            {/* Marquee Area */}
            <div className="relative w-full">
                <div className="absolute left-0 top-0 h-full w-24 z-10 bg-gradient-to-r from-white to-transparent" />
                <div className="absolute right-0 top-0 h-full w-24 z-10 bg-gradient-to-l from-white to-transparent" />

                <div className="flex animate-marquee-rtl gap-20 items-center w-max">
                    {[...logos, ...logos].map((logo, index) => (
                        <div
                            key={index}
                            className="flex-shrink-0 w-32 md:w-40 flex items-center justify-center  hover:opacity-100 transition-all duration-500"
                        >
                            <img
                                src={logo}
                                alt={`logo-${index}`}
                                className="h-25 20:h-15 w-auto object-contain"
                            />
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default LogoMarquee;