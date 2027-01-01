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
  "Digital Marketing",
  "Content Creation",
  "Tuition",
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
            setServiceOptions([...new Set([...names, "Tuition", "Other"])]);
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
      className="w-full min-h-[100dvh] bg-white text-black font-poppins selection:bg-lime-300 pt-22 pb-6 md:pt-24 md:pb-8 flex flex-col justify-center"
    >
      <div className="max-w-[1900px] w-full mx-auto px-6 md:px-16 flex flex-col gap-2">
        {/* TOP SECTION */}
        <div className="flex flex-row justify-between items-start w-full mb-1">
          <div className="flex flex-row items-start w-full">
            <div className="flex items-center gap-1.5 pt-3 md:pt-6 shrink-0">
              <div className="w-1.5 h-1.5 bg-black rounded-full" />
              <span className="text-xs md:text-sm font-medium text-black">
                Contact
              </span>
            </div>

            <div className="w-full">
              <h1 className="text-5xl sm:text-6xl md:text-7xl lg:text-[6.25rem] xl:text-[7.5rem] font-medium tracking-tight leading-[0.88] text-black w-full">
                <span className="block pl-14 sm:pl-24 md:pl-36 lg:pl-48">
                  It&apos;s nice to
                </span>
                <span className="block pl-6 sm:pl-12 md:pl-20 lg:pl-24">
                  meet ya
                  <div className="inline-flex items-center justify-center bg-[#D4FF59] rounded-full w-11 h-11 sm:w-14 sm:h-14 md:w-16 md:h-16 lg:w-20 lg:h-20 ml-4 md:ml-8 align-middle hover:scale-105 transition-transform duration-500 cursor-pointer shadow-lg">
                    <ArrowDownRight className="w-6 h-6 sm:w-7 sm:h-7 md:w-9 md:h-9 lg:w-11 lg:h-11 text-black" />
                  </div>
                </span>
              </h1>
            </div>
          </div>
        </div>

        <div className="w-full h-px bg-gray-100/80 my-2" />

        {/* BOTTOM SECTION */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-16 items-start">
          {/* LEFT */}
          <div className="lg:col-span-5 flex flex-col gap-4 pt-1">
            <p className="text-base md:text-xl text-black/65 leading-relaxed font-light max-w-md">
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
                className="text-base md:text-xl font-bold text-black border-b border-gray-200 hover:border-black transition-all inline-block"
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
              className="flex flex-col gap-2.5"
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

              <div className="grid grid-cols-1 md:grid-cols-2 gap-x-6 gap-y-2.5">
                <input
                  name="name"
                  type="text"
                  required
                  value={formData.name}
                  onChange={handleChange}
                  placeholder="Name"
                  className="w-full border-b border-gray-200 py-2 focus:outline-none focus:border-black transition-all text-base md:text-lg bg-transparent"
                />

                <input
                  name="email"
                  type="email"
                  required
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="Email Address"
                  className="w-full border-b border-gray-200 py-2 focus:outline-none focus:border-black transition-all text-base md:text-lg bg-transparent"
                />

                <input
                  name="phone"
                  type="tel"
                  value={formData.phone}
                  onChange={handleChange}
                  placeholder="Phone (Optional)"
                  className="w-full md:col-span-2 border-b border-gray-200 py-2 focus:outline-none focus:border-black transition-all text-base md:text-lg bg-transparent"
                />

                <div className="md:col-span-2 flex flex-col gap-2 py-1.5">
                  <p className="text-xs md:text-sm font-medium tracking-[0.08em] text-black/70 ml-1">
                    What can we help you with?
                  </p>

                  <div className="flex flex-wrap gap-2">
                    {serviceOptions.map((service) => (
                      <label
                        key={service}
                        className={`cursor-pointer px-4 py-1.5 rounded-full border text-xs md:text-sm font-medium transition-all duration-500 ${formData.services.includes(service)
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
                  className="w-full md:col-span-2 border-b border-gray-200 py-2 focus:outline-none focus:border-black transition-all text-base md:text-lg bg-transparent resize-none"
                />
              </div>

              <button
                type="submit"
                disabled={isSubmitting}
                className="mt-2 bg-black hover:bg-[#D4FF59] hover:text-black text-white px-8 py-3 rounded-full font-bold text-xs md:text-[13px] uppercase tracking-widest transition-all duration-500 flex items-center gap-2 w-fit"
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