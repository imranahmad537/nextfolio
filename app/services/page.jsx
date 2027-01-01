"use client";
import React, { useEffect } from 'react';
import { ArrowUpRight } from 'lucide-react';
import Link from 'next/link';

const AllServices = () => {
    // Scroll to top on mount
    useEffect(() => {
        window.scrollTo(0, 0);
    }, []);

    const designServices = [
        "Brand Identity",
        "Web Design",
        "eCommerce",
        "Shopify",
        "Graphic Design"
    ];

    const developmentServices = [
        "Web Development",
        "Craft CMS",
        "Shopify",
        "eCommerce",
        "Odoo"
    ];

    const supportServices = [
        "Web Hosting",
        "SEO",
        "Content Writing",
        "Digital Marketing",
        "Content Creation"
    ];

    const ServiceCategory = ({ title, description, services }) => (
        <section className="px-6 py-12 md:px-12 lg:px-24 border-t border-gray-100 bg-white font-['Poppins']">
            <div className="max-w-[1600px] mx-auto">
                {/* Top: Huge Heading (Solid Black, Sentence case, Semibold weight) */}
                <h2 className="text-[6rem] md:text-[10rem] lg:text-[21rem] font-medium leading-[0.7] mb-10 -ml-1 md:-ml-2 text-black tracking-tighter">
                    {title}
                </h2>

                {/* Bottom: Two Column Layout */}
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-24 items-start">
                    {/* Left: Description */}
                    <div className="lg:col-span-6">
                        <p className="text-2xl md:text-3xl lg:text-4xl font-normal leading-tight tracking-tight text-gray-900 max-w-xl py-20">
                            {description}
                        </p>
                    </div>

                    {/* Right: Service List */}
                    <div className="lg:col-span-6 lg:py-20">
                        <div className="border-t border-[#c1f238]">
                            {services.map((service, index) => (
                                <Link
                                    href={`/services/${service.toLowerCase().replace(/ /g, '-')}`}
                                    key={service}
                                    className="group flex items-center py-8 border-b border-[#c1f238] cursor-pointer hover:bg-gray-50 transition-all duration-300 px-4 -mx-4"
                                >
                                    <span className="text-sm font-medium mr-8 text-black font-['Jost']">{(index + 1).toString().padStart(2, '0')}</span>

                                    <span className="text-xl md:text-2xl font-normal tracking-tight text-black">
                                        {service}
                                    </span>
                                    <div className="ml-auto opacity-0 group-hover:opacity-100 transition-opacity">
                                        <ArrowUpRight size={24} className="text-black" />
                                    </div>
                                </Link>
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );

    return (
        <div className="bg-white min-h-screen font-['Poppins'] selection:bg-[#c1f238]/30">
            {/* HERO SECTION */}
            <section className="min-h-[90vh] px-6 pt-40 pb-20 md:px-12 lg:px-24 flex flex-col justify-center">
                <div className="max-w-[1600px] mx-auto w-full">
                    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-24 items-start relative">
                        {/* Upper Left: Headline and Services Tag */}
                        <div className="lg:col-span-12 mb-12">
                            <div className="flex items-center gap-2 mb-10">

                                {/* <span className="text-sm font-bold uppercase tracking-[0.25em] text-gray-500 font-['Jost']">Services</span> */}
                                <span className="w-1.5 h-1.5 bg-[#c1f238] rounded-full animate-pulse"></span>
                                <span className="text-sm uppercase tracking-[0.3em] font-semibold text-black">Services</span>
                            </div>
                            <h1 className="text-5xl md:text-7xl lg:text-[7rem] font-medium tracking-tighter leading-[0.9] text-black max-w-5xl">
                                We're a digital <br />
                                marketing agency <br />
                                with expertise
                            </h1>
                        </div>

                        {/* Lower Right: Paragraph */}
                        <div className="lg:col-span-6 lg:col-start-7 mt-1">
                            <p className="text-2xl md:text-3xl lg:text-[2.5rem] font-normal leading-[1.3] tracking-tight text-gray-900 max-w-2xl">
                                We bring our passion for good design to brave brands and deliver something you can shout about.
                            </p>
                        </div>
                    </div>
                </div>
            </section>

            <main>
                <ServiceCategory
                    title="Design"
                    description="Brand designers and web designers in-house crafting visuals to match your brand values."
                    services={designServices}
                />

                <ServiceCategory
                    title="Develop"
                    description="Building robust, scalable digital platforms and custom CMS solutions that perform flawlessly."
                    services={developmentServices}
                />

                <ServiceCategory
                    title="Support"
                    description="Ensuring your digital presence remains strong, optimized, and always ahead of the curve."
                    services={supportServices}
                />
            </main>
        </div>
    );
};

export default AllServices;