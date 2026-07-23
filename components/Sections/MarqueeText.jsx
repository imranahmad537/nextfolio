"use client";

import React, { useState, useEffect } from "react";
import { ArrowUpRight } from "lucide-react";

export default function MarqueeText() {
  const [text, setText] = useState(
    "Let's work together. Let's work together. Let's work together. "
  );

  useEffect(() => {
    const apiUrl =
      process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000";

    fetch(`${apiUrl}/api/v1/marquee`)
      .then((res) => res.json())
      .then((data) => {
        if (data.success && data.data?.text) {
          setText(data.data.text + " ");
        }
      })
      .catch((err) => console.error("Failed to fetch marquee text:", err));
  }, []);

  const repeatCount = 20;

  return (
    <section className="w-full bg-white text-black py-10 overflow-hidden">

      {/* LEFT → RIGHT */}
      <div className="relative w-full overflow-hidden py-3">
        <div className="animate-ltr flex whitespace-nowrap">
          <a href="/contact" className="flex items-center">
            {Array.from({ length: repeatCount }).map((_, i) => (
              <span
                key={`ltr-${i}`}
                className="flex items-center font-medium lg:text-[10rem] text-7xl tracking-tighter"
              >
                {text}
                <ArrowUpRight className="mx-10 lg:mx-16 w-10 h-10 lg:w-20 lg:h-20" />
              </span>
            ))}
          </a>
        </div>
      </div>

      {/* RIGHT → LEFT */}
      <div className="relative w-full overflow-hidden py-3">
        <div className="animate-rtl flex whitespace-nowrap font-medium ">
          <a href="/contact" className="flex items-center">
            {Array.from({ length: repeatCount }).map((_, i) => (
              <span
                key={`rtl-${i}`}
                className="flex items-center lg:text-[10rem] text-7xl tracking-tighter"
              >
                {text}
                <ArrowUpRight className="mx-10 lg:mx-16 w-10 h-10 lg:w-20 lg:h-20" />
              </span>
            ))}
          </a>
        </div>
      </div>

      {/* Animations */}
      <style jsx>{`
        @keyframes ltr {
          0% { transform: translateX(0%); }
          100% { transform: translateX(-50%); }
        }

        @keyframes rtl {
          0% { transform: translateX(-50%); }
          100% { transform: translateX(0%); }
        }

        .animate-ltr {
          animation: ltr 120s linear infinite;
        }

        .animate-rtl {
          animation: rtl 120s linear infinite;
        }
      `}</style>
    </section>
  );
}