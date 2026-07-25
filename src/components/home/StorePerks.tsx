"use client";

import React, { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

export default function StorePerks() {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (containerRef.current) {
      const cards = containerRef.current.children;

      gsap.fromTo(
        cards,
        { opacity: 0, y: 35 },
        {
          opacity: 1,
          y: 0,
          duration: 0.7,
          stagger: 0.12,
          ease: "power2.out",
          scrollTrigger: {
            trigger: containerRef.current,
            start: "top 85%",
            toggleActions: "play none none none",
          },
        }
      );
    }
  }, []);

  return (
    <section
      ref={containerRef}
      className="grid grid-cols-1 md:grid-cols-2 gap-6"
    >
      {/* Card 1: Sourced Delivery */}
      <div className="relative opacity-0 bg-gradient-to-br from-[#C28E4A] via-[#D4943E] to-[#B17E3D] text-[#FFFDF9] rounded-3xl p-8 overflow-hidden group shadow-sm hover:shadow-md transition-all duration-300 hover:scale-[1.01] cursor-pointer">
        {/* Specular sheen flash effect */}
        <div className="absolute top-0 -left-[100%] w-[50%] h-full bg-gradient-to-r from-transparent via-white/15 to-transparent skew-x-12 group-hover:left-[150%] transition-all duration-1000 ease-out"></div>

        <div className="flex justify-between items-center h-full gap-6">
          <div className="space-y-4 max-w-[70%]">
            <span className="bg-white/15 px-3 py-1 rounded-full text-[10px] font-bold tracking-widest uppercase text-[#FFFDF9]/90 border border-white/10">
              Direct Sourcing Delivery
            </span>
            <h3 className="text-2xl font-sans font-bold leading-tight">
              Pure Sourced Delivery
            </h3>
            <p className="text-white/80 text-xs leading-relaxed font-medium">
              Order authentic, freshly farmed organic harvests above $50 and enjoy free doorstep shipping across the region.
            </p>
          </div>

          {/* Decorative graphic icon */}
          <div className="text-white/10 group-hover:scale-105 transition-transform duration-300">
            <svg className="w-20 h-20" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
          </div>
        </div>
      </div>

      {/* Card 2: Heritage Club Card */}
      <div className="relative opacity-0 bg-gradient-to-br from-[#DEAA66] via-[#D4943E] to-[#C27E2B] text-[#FFFDF9] rounded-3xl p-8 overflow-hidden group shadow-sm hover:shadow-md transition-all duration-300 hover:scale-[1.01] cursor-pointer">
        {/* Specular sheen flash effect */}
        <div className="absolute top-0 -left-[100%] w-[50%] h-full bg-gradient-to-r from-transparent via-white/15 to-transparent skew-x-12 group-hover:left-[150%] transition-all duration-1000 ease-out"></div>

        <div className="flex justify-between items-center h-full gap-6">
          <div className="space-y-4 max-w-[70%]">
            <span className="bg-white/15 px-3 py-1 rounded-full text-[10px] font-bold tracking-widest uppercase text-[#FFFDF9]/90 border border-white/10">
              Exclusive Access
            </span>
            <h3 className="text-2xl font-sans font-bold leading-tight">
              Heritage Club Membership
            </h3>
            <p className="text-white/80 text-xs leading-relaxed font-medium">
              Join our exclusive club membership to save an extra flat 5% off on all organic spices, oils, and dry fruits.
            </p>
          </div>

          {/* Decorative graphic icon */}
          <div className="text-white/10 group-hover:scale-105 transition-transform duration-300">
            <svg className="w-20 h-20" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.2" d="M3 10h18M7 15h1m4 0h1m-7 4h12a3 3 0 003-3V8a3 3 0 00-3-3H6a3 3 0 00-3 3v8a3 3 0 003 3z" />
            </svg>
          </div>
        </div>
      </div>
    </section>
  );
}
