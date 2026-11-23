"use client";

import React, { useState, useEffect } from "react";
import { ArrowUpRight, ArrowRight, Play, ArrowDownRight } from "lucide-react";
import toast from "react-hot-toast";
import { motion } from "framer-motion";

export default function ContactUs() {
    const [serviceOptions, setServiceOptions] = useState([]);
    const [formData, setFormData] = useState({
        name: "",
        email: "",
        phone: "",
        services: [],
        otherService: "",
        message: "",
    });
    const [isSubmitting, setIsSubmitting] = useState(false);

    useEffect(() => {
        const apiUrl =
            process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000";

        fetch(`${apiUrl}/api/v1/services`)
            .then((res) => res.json())
            .then((data) => {
                const names = data.map((s) => s.name);
                setServiceOptions([...names, "Other"]);
            })
            .catch(() =>
                setServiceOptions([
                    "Branding",
                    "Development",
                    "UI/UX Design",
                    "Graphic Design",
                    "SEO",
                    "Other",
                ])
            );
    }, []);

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData((prev) => ({ ...prev, [name]: value }));
    };

    const handleCheckboxChange = (service) => {
        setFormData((prev) => ({
            ...prev,
            services: prev.services.includes(service)
                ? prev.services.filter((s) => s !== service)
                : [...prev.services, service],
        }));
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setIsSubmitting(true);

        try {
            const payload = { ...formData };

            if (formData.services.includes("Other") && formData.otherService) {
                payload.services = [
                    ...formData.services.filter((s) => s !== "Other"),
                    formData.otherService,
                ];
            }

            const apiUrl =
                process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000";

            const res = await fetch(`${apiUrl}/api/v1/contact`, {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(payload),
            });

            if (!res.ok) throw new Error();

            toast.success("Message sent! We'll be in touch within 24 hours.");

            setFormData({
                name: "",
                email: "",
                phone: "",
                services: [],
                otherService: "",
                message: "",
            });
        } catch {
            toast.error("Something went wrong. Please try again.");
        } finally {
            setIsSubmitting(false);
        }
    };

    return (
        <div
            id="contact"
            className="w-full h-screen bg-white text-black font-poppins selection:bg-lime-300 overflow-hidden flex flex-col justify-center"
        >
            <div className="max-w-[1900px] w-full mx-auto px-6 md:px-16 flex flex-col gap-2">
                {/* TOP SECTION */}
                <div className="flex flex-row justify-between mt-15 items-start w-full mb-4">
                    <div className="flex flex-row items-start w-full">
                        <div className="flex items-center gap-1.5 pt-8 md:pt-14 shrink-0">
                            <div className="w-1.5 h-1.5 bg-black rounded-full" />
                            <span className="text-[12px] font-medium text-black">
                                Contact
                            </span>
                        </div>

                        <div className="w-full">
                            <h1 className="text-6xl md:text-9xl lg:text-[11rem] font-medium tracking-tight leading-[0.82] text-black w-full">
                                <span className="block pl-24 md:pl-48 lg:pl-64">
                                    It's nice to
                                </span>
                                <span className="block pl-12 md:pl-24 lg:pl-32">
                                    meet ya
                                    <div className="inline-flex items-center justify-center bg-[#D4FF59] rounded-full w-14 h-14 md:w-28 md:h-28 ml-6 md:ml-10 align-middle hover:scale-105 transition-transform duration-500 cursor-pointer shadow-lg">
                                        <ArrowDownRight className="w-8 h-8 md:w-16 md:h-16 text-black" />
                                    </div>
                                </span>
                            </h1>
                        </div>
                    </div>
                </div>

                <div className="w-full h-px bg-gray-100/80 my-4" />

                {/* BOTTOM SECTION */}
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-20 items-start">
                    {/* LEFT */}
                    <div className="lg:col-span-5 flex flex-col gap-6 pt-2">
                        <p className="text-base md:text-xl text-black/60 leading-relaxed font-light max-w-sm">
                            Have a question, idea, or project in mind? I'd love to hear from
                            you. <br />
                            Fill out the form below with your details, and I'll get back to
                            you.
                        </p>

                        <div className="mt-2">
                            <span className="text-black/70 text-[12px] block mb-1 font-medium tracking-widest">
                                Hate contact forms?
                            </span>
                            <a
                                href="mailto:itsimran.dev@gmail.com"
                                className="text-base font-bold text-black border-b border-gray-200 hover:border-black transition-all inline-block"
                            >
                                itsimran.dev@gmail.com
                            </a>
                        </div>
                    </div>

                    {/* RIGHT */}
                    <div className="lg:col-span-7 w-full">
                        <form onSubmit={handleSubmit} className="flex flex-col gap-4">
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-x-6 gap-y-4">
                                <input
                                    name="name"
                                    required
                                    value={formData.name}
                                    onChange={handleChange}
                                    placeholder="Name"
                                    className="w-full border-b border-gray-200 py-3 focus:outline-none focus:border-black transition-all text-base bg-transparent"
                                />

                                <input
                                    name="email"
                                    required
                                    value={formData.email}
                                    onChange={handleChange}
                                    placeholder="Email Address"
                                    className="w-full border-b border-gray-200 py-3 focus:outline-none focus:border-black transition-all text-base bg-transparent"
                                />

                                <input
                                    name="phone"
                                    value={formData.phone}
                                    onChange={handleChange}
                                    placeholder="Phone (Optional)"
                                    className="w-full md:col-span-2 border-b border-gray-200 py-3 focus:outline-none focus:border-black transition-all text-base bg-transparent"
                                />

                                <div className="md:col-span-2 flex flex-col gap-3 py-4">
                                    <p className="text-[12px] font-medium tracking-[0.1em] text-black/70 ml-1">
                                        What can we help you with?
                                    </p>

                                    <div className="flex flex-wrap gap-2">
                                        {serviceOptions.map((service) => (
                                            <label
                                                key={service}
                                                className={`cursor-pointer px-5 py-2 rounded-full border text-[13px] font-medium transition-all duration-500 ${formData.services.includes(service)
                                                        ? "bg-black border-black text-[#D4FF59]"
                                                        : "bg-white border-gray-200 text-black/60"
                                                    }`}
                                            >
                                                <input
                                                    type="checkbox"
                                                    className="hidden"
                                                    checked={formData.services.includes(service)}
                                                    onChange={() => handleCheckboxChange(service)}
                                                />
                                                {service}
                                            </label>
                                        ))}
                                    </div>
                                </div>

                                <textarea
                                    name="message"
                                    required
                                    rows={2}
                                    value={formData.message}
                                    onChange={handleChange}
                                    placeholder="Tell us about your project"
                                    className="w-full md:col-span-2 border-b border-gray-200 py-3 focus:outline-none focus:border-black transition-all text-base bg-transparent resize-none"
                                />
                            </div>

                            <button
                                type="submit"
                                disabled={isSubmitting}
                                className="bg-black hover:bg-[#D4FF59] hover:text-black text-white px-10 py-3.5 rounded-full font-bold text-[12px] uppercase tracking-widest transition-all duration-500 flex items-center gap-2 w-fit"
                            >
                                {isSubmitting ? "Sending..." : "Send Message"}
                                {!isSubmitting && <ArrowRight size={14} />}
                            </button>
                        </form>
                    </div>
                </div>
            </div>
        </div>
    );
}