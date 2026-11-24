"use client";

import React from "react";
import { motion } from "framer-motion";

interface CertificationItem {
    id: string;
    vendorName: string;
    vendorLogo: React.ReactNode;
    badge: React.ReactNode;
    titleLines: [string, string];
    accentColor: string;
    credentialId?: string;
}

const certifications: CertificationItem[] = [
    {
        id: "odoo-functional",
        vendorName: "Odoo",
        accentColor: "#714B67",
        credentialId: "ODOO-ERP-2025",
        vendorLogo: (
            <div className="flex items-center gap-2">
                <span className="inline-flex h-7 w-7 items-center justify-center rounded-lg bg-[#714B67] text-xs font-extrabold text-white">
                    O
                </span>
                <span className="text-xl font-extrabold tracking-tight text-[#714B67]">
                    odoo
                </span>
            </div>
        ),
        badge: (
            <div className="relative flex h-36 w-36 flex-col items-center justify-center rounded-2xl border-2 border-[#714B67]/30 bg-gradient-to-b from-neutral-900 to-black p-3 text-center text-white shadow-md">
                <span className="text-[10px] font-semibold uppercase tracking-[0.2em] text-[#D4FF59]">
                    Certified
                </span>
                <span className="mt-1 text-lg font-extrabold leading-tight">
                    Odoo ERP
                </span>
                <span className="mt-1.5 rounded-full bg-[#714B67] px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-white">
                    Implementer
                </span>
            </div>
        ),
        titleLines: ["Odoo ERP", "Certifications"],
    },
    {
        id: "nextjs-web",
        vendorName: "Next.js",
        accentColor: "#111111",
        credentialId: "WEB-NEXT-2025",
        vendorLogo: (
            <div className="flex items-center gap-2">
                <span className="inline-flex h-7 w-7 items-center justify-center rounded-full bg-black text-xs font-black text-white">
                    N
                </span>
                <span className="text-lg font-extrabold tracking-tight text-black">
                    NEXT.JS
                </span>
            </div>
        ),
        badge: (
            <div className="relative flex h-36 w-36 flex-col items-center justify-center rounded-full border-4 border-black bg-neutral-950 p-3 text-center text-white shadow-md">
                <span className="text-[10px] font-semibold uppercase tracking-[0.18em] text-neutral-400">
                    Full-Stack
                </span>
                <span className="mt-1 text-base font-extrabold leading-tight text-white">
                    Web &amp; React
                </span>
                <span className="mt-1.5 rounded-md bg-[#D4FF59] px-2 py-0.5 text-[10px] font-extrabold uppercase tracking-wider text-black">
                    Specialist
                </span>
            </div>
        ),
        titleLines: ["Web Development", "Certifications"],
    },
    {
        id: "cloud-devops",
        vendorName: "Cloud",
        accentColor: "#D97706",
        credentialId: "CLD-ARCH-2025",
        vendorLogo: (
            <div className="flex flex-col items-center leading-none">
                <span className="text-xl font-black tracking-tight text-neutral-900">
                    cloud
                </span>
                <span className="mt-0.5 h-1 w-12 rounded-full bg-amber-500" />
            </div>
        ),
        badge: (
            <div
                className="relative flex h-36 w-36 flex-col items-center justify-center bg-neutral-900 p-3 text-center text-white shadow-md"
                style={{
                    clipPath:
                        "polygon(50% 0%, 95% 25%, 95% 75%, 50% 100%, 5% 75%, 5% 25%)",
                }}
            >
                <span className="text-[9px] font-semibold uppercase tracking-[0.2em] text-amber-400">
                    Cloud Ops
                </span>
                <span className="mt-1 text-sm font-extrabold leading-tight">
                    Solutions
                </span>
                <span className="text-xs font-semibold text-neutral-300">
                    Architect
                </span>
            </div>
        ),
        titleLines: ["Cloud & DevOps", "Certifications"],
    },
    {
        id: "api-security",
        vendorName: "Security",
        accentColor: "#DC2626",
        credentialId: "SEC-APP-2025",
        vendorLogo: (
            <div className="flex items-center gap-1.5">
                <span className="text-lg font-black tracking-wider text-red-600">
                    SECURE
                </span>
                <span className="rounded bg-red-600 px-1.5 py-0.5 text-[10px] font-bold text-white">
                    DEV
                </span>
            </div>
        ),
        badge: (
            <div
                className="relative flex h-36 w-32 flex-col items-center justify-center bg-gradient-to-b from-red-700 to-neutral-950 p-3 text-center text-white shadow-md"
                style={{
                    clipPath: "polygon(0 0, 100% 0, 100% 68%, 50% 100%, 0 68%)",
                }}
            >
                <span className="text-[10px] font-bold uppercase tracking-widest text-red-200">
                    AppSec
                </span>
                <span className="mt-1 text-base font-black leading-tight">
                    API &amp; Auth
                </span>
                <span className="mt-1 text-xs font-semibold text-[#D4FF59]">
                    Verified
                </span>
            </div>
        ),
        titleLines: ["Security & API", "Certifications"],
    },
];

function mycert() {
    return (
        <section
            id="certifications"
            className="w-full bg-neutral-50 px-4 py-20 md:px-10 lg:px-16"
        >
            <div className="mx-auto max-w-6xl">
                {/* Section Header */}
                <div className="mb-12 flex flex-col items-start justify-between gap-4 md:flex-row md:items-end">
                    <div>
                        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-neutral-500">
                            Credentials &amp; Training
                        </p>
                        <h2 className="mt-2 text-3xl font-bold tracking-tight text-black md:text-5xl">
                            Certifications<span className="text-[#9ec727]">.</span>
                        </h2>
                    </div>
                    <p className="max-w-md text-sm text-neutral-600 md:text-base">
                        Verified milestones across modern web engineering, ERP workflows,
                        cloud infrastructure, and application reliability.
                    </p>
                </div>

                {/* 4-Card Grid Matching Reference Layout */}
                <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
                    {certifications.map((cert, index) => (
                        <motion.article
                            key={cert.id}
                            initial={{ opacity: 0, y: 24 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true, amount: 0.2 }}
                            transition={{
                                duration: 0.45,
                                delay: index * 0.08,
                                ease: "easeOut",
                            }}
                            whileHover={{ y: -6 }}
                            style={{ borderColor: `${cert.accentColor}55` }}
                            className="group relative flex flex-col items-center justify-between overflow-hidden rounded-3xl border bg-white px-5 pt-7 pb-6 text-center shadow-sm transition-shadow duration-300 hover:shadow-xl"
                        >
                            {/* Top Vendor Logo */}
                            <div className="flex min-h-[44px] items-center justify-center">
                                {cert.vendorLogo}
                            </div>

                            {/* Divider Line + Centered Dot */}
                            <div className="relative my-4 flex w-full items-center justify-center">
                                <div
                                    className="h-[1px] w-full opacity-35"
                                    style={{ backgroundColor: cert.accentColor }}
                                />
                                <span
                                    className="absolute h-2.5 w-2.5 rounded-full"
                                    style={{ backgroundColor: cert.accentColor }}
                                />
                            </div>

                            {/* Center Badge */}
                            <div className="my-2 flex flex-1 items-center justify-center transition-transform duration-300 group-hover:scale-105">
                                {cert.badge}
                            </div>

                            {/* Bottom 2-Line Category Label */}
                            <div className="mt-5">
                                <h3
                                    className="text-lg font-bold leading-snug"
                                    style={{ color: cert.accentColor }}
                                >
                                    <span className="block">{cert.titleLines[0]}</span>
                                    <span className="block">{cert.titleLines[1]}</span>
                                </h3>
                            </div>

                            {/* Bottom Accent Bar */}
                            <span
                                aria-hidden="true"
                                className="absolute bottom-0 left-1/2 h-1.5 w-16 -translate-x-1/2 rounded-t-full transition-all duration-300 group-hover:w-28"
                                style={{ backgroundColor: cert.accentColor }}
                            />
                        </motion.article>
                    ))}
                </div>
            </div>
        </section>
    );
}
export default mycert;