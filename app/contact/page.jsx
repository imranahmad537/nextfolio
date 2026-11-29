"use client";

import React, { useState, useEffect } from "react";
import { ArrowRight, ArrowDownRight } from "lucide-react";
import toast from "react-hot-toast";

const DEFAULT_SERVICES = [
  "Branding",
  "Development",
  "UI/UX Design",
  "Graphic Design",
  "SEO",
  "Other",
];

export default function ContactUs() {
  const [serviceOptions, setServiceOptions] = useState(DEFAULT_SERVICES);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    services: [],
    otherService: "",
    message: "",
    website: "",
  });
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    const apiUrl = process.env.NEXT_PUBLIC_API_URL;
    if (!apiUrl) return;

    fetch(`${apiUrl}/api/v1/services`)
      .then((res) => res.json())
      .then((data) => {
        if (Array.isArray(data) && data.length > 0) {
          const names = data.map((s) => s.name).filter(Boolean);
          if (names.length > 0) {
            setServiceOptions([...names, "Other"]);
          }
        }
      })
      .catch(() => setServiceOptions(DEFAULT_SERVICES));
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

      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      const result = await res.json().catch(() => ({}));
      if (!res.ok) {
        throw new Error(
          result.error || "Something went wrong. Please try again."
        );
      }

      toast.success("Message sent! We'll be in touch within 24 hours.");

      setFormData({
        name: "",
        email: "",
        phone: "",
        services: [],
        otherService: "",
        message: "",
        website: "",
      });
    } catch (err) {
      toast.error(err?.message || "Something went wrong. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div
      id="contact"
      className="w-full min-h-[100dvh] bg-white text-black font-poppins selection:bg-lime-300 py-6 md:py-8 flex flex-col justify-center"
    >
      <div className="max-w-[1900px] w-full mx-auto px-6 md:px-16 flex flex-col gap-2">
        {/* TOP SECTION */}
        <div className="flex flex-row justify-between items-start w-full mb-2">
          <div className="flex flex-row items-start w-full">
            <div className="flex items-center gap-1.5 pt-6 md:pt-12 shrink-0">
              <div className="w-1.5 h-1.5 bg-black rounded-full" />
              <span className="text-xs md:text-sm font-medium text-black">
                Contact
              </span>
            </div>

            <div className="w-full">
              <h1 className="text-6xl md:text-9xl lg:text-[11rem] font-medium tracking-tight leading-[0.82] text-black w-full">
                <span className="block pl-24 md:pl-48 lg:pl-64">
                  It&apos;s nice to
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

        <div className="w-full h-px bg-gray-100/80 my-2 md:my-3" />

        {/* BOTTOM SECTION */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-20 items-start">
          {/* LEFT */}
          <div className="lg:col-span-5 flex flex-col gap-5 pt-1">
            <p className="text-lg md:text-[1.35rem] text-black/65 leading-relaxed font-light max-w-md">
              Have a question, idea, or project in mind? I&apos;d love to hear
              from you. <br />
              Fill out the form below with your details, and I&apos;ll get back
              to you.
            </p>

            <div className="mt-1">
              <span className="text-black/70 text-xs md:text-sm block mb-1 font-medium tracking-widest">
                Hate contact forms?
              </span>
              <a
                href="mailto:itsimran.dev@gmail.com"
                className="text-lg md:text-xl font-bold text-black border-b border-gray-200 hover:border-black transition-all inline-block"
              >
                itsimran.dev@gmail.com
              </a>
            </div>
          </div>

          {/* RIGHT */}
          <div className="lg:col-span-7 w-full">
            <form
              id="contact-form"
              onSubmit={handleSubmit}
              className="flex flex-col gap-3"
            >
              <input
                type="text"
                name="website"
                tabIndex={-1}
                autoComplete="off"
                value={formData.website}
                onChange={handleChange}
                aria-hidden="true"
                className="hidden"
              />

              <div className="grid grid-cols-1 md:grid-cols-2 gap-x-6 gap-y-3">
                <input
                  name="name"
                  type="text"
                  required
                  value={formData.name}
                  onChange={handleChange}
                  placeholder="Name"
                  className="w-full border-b border-gray-200 py-2.5 focus:outline-none focus:border-black transition-all text-base md:text-lg bg-transparent"
                />

                <input
                  name="email"
                  type="email"
                  required
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="Email Address"
                  className="w-full border-b border-gray-200 py-2.5 focus:outline-none focus:border-black transition-all text-base md:text-lg bg-transparent"
                />

                <input
                  name="phone"
                  type="tel"
                  value={formData.phone}
                  onChange={handleChange}
                  placeholder="Phone (Optional)"
                  className="w-full md:col-span-2 border-b border-gray-200 py-2.5 focus:outline-none focus:border-black transition-all text-base md:text-lg bg-transparent"
                />

                <div className="md:col-span-2 flex flex-col gap-2.5 py-2">
                  <p className="text-xs md:text-sm font-medium tracking-[0.08em] text-black/70 ml-1">
                    What can we help you with?
                  </p>

                  <div className="flex flex-wrap gap-2">
                    {serviceOptions.map((service) => (
                      <label
                        key={service}
                        className={`cursor-pointer px-4 md:px-5 py-1.5 md:py-2 rounded-full border text-xs md:text-sm font-medium transition-all duration-500 ${
                          formData.services.includes(service)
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
                  className="w-full md:col-span-2 border-b border-gray-200 py-2.5 focus:outline-none focus:border-black transition-all text-base md:text-lg bg-transparent resize-none"
                />
              </div>

              <button
                type="submit"
                disabled={isSubmitting}
                className="mt-1 bg-black hover:bg-[#D4FF59] hover:text-black text-white px-10 py-3.5 rounded-full font-bold text-xs md:text-[13px] uppercase tracking-widest transition-all duration-500 flex items-center gap-2 w-fit"
              >
                {isSubmitting ? "Sending..." : "Send Message"}
                {!isSubmitting && <ArrowRight size={15} />}
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}
