"use client";

import React, { useEffect, useRef, useState } from "react";
import { storesData } from "@/data/stores";
import SectionHeader from "../ui/SectionHeader";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

export default function SourcingOrigins() {
  const containerRef = useRef<HTMLElement>(null);
  const [expandedStoreId, setExpandedStoreId] = useState<string | null>(null);

  useEffect(() => {
    if (containerRef.current) {
      const header = containerRef.current.querySelector('[data-purpose="section-header"]');
      const cards = containerRef.current.querySelectorAll(".origin-card");

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: containerRef.current,
          start: "top 85%",
          toggleActions: "play none none none",
        },
      });

      if (header) {
        tl.fromTo(
          header,
          { opacity: 0, y: 20 },
          { opacity: 1, y: 0, duration: 0.6, ease: "power2.out" }
        );
      }

      if (cards.length > 0) {
        tl.fromTo(
          cards,
          { opacity: 0, y: 30 },
          { opacity: 1, y: 0, duration: 0.7, stagger: 0.1, ease: "power2.out" },
          "-=0.4"
        );
      }
    }
  }, []);

  return (
    <section ref={containerRef} className="space-y-6">
      <div data-purpose="section-header" className="opacity-0">
        <SectionHeader title="Our Sourcing Origins" actionHref="/categories" />
      </div>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-start">
        {storesData.map((store) => {
          const isExpanded = expandedStoreId === store.id;

          return (
            <div
              key={store.id}
              className="origin-card opacity-0 bg-[#F5F1E8] border border-[#DEAA66]/20 rounded-3xl overflow-hidden shadow-xs hover:shadow-md transition-all duration-300 flex flex-col h-full self-start"
            >
              {/* Image Section on Top */}
              <div className="w-full h-48 overflow-hidden relative bg-gray-150 group shrink-0">
                <img
                  src={store.imageUrl}
                  alt={store.name}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                {/* Location Badge on Top Left of Image */}
                <div className="absolute top-4 left-4 bg-white/95 backdrop-blur-xs px-3 py-1.5 rounded-xl border border-white/30 text-xs font-bold text-[#7A3E1D] flex items-center gap-1 shadow-xs">
                  <svg className="w-3.5 h-3.5 text-[#DEAA66]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                  </svg>
                  <span>{store.deliverySpeed}</span>
                </div>
              </div>

              {/* Content Section below image */}
              <div className="p-5 flex-1 flex flex-col justify-between">
                <div className="space-y-2">
                  <h3 className="font-playfair text-xl font-bold tracking-tight text-[#1B3C29]">
                    {store.name}
                  </h3>
                  <p className="text-[#8C9390] text-xs font-normal leading-relaxed">
                    {store.description}
                  </p>

                  {/* Inline Expanded SEO detailed story */}
                  <div
                    className={`transition-all duration-300 overflow-hidden ${
                      isExpanded ? "max-h-[300px] opacity-100 mt-3 pt-3 border-t border-[#DEAA66]/20" : "max-h-0 opacity-0"
                    }`}
                  >
                    <p className="text-gray-600 text-xs font-normal leading-relaxed">
                      {store.longDescription}
                    </p>
                  </div>
                </div>

                <button
                  onClick={() => setExpandedStoreId(isExpanded ? null : store.id)}
                  className="mt-4 text-[#C28E4A] hover:text-[#B17E3D] font-bold text-xs flex items-center gap-1 cursor-pointer transition-colors w-fit group"
                >
                  <span>{isExpanded ? "Read Less" : "Read More"}</span>
                  <svg
                    className={`w-3.5 h-3.5 transition-transform duration-300 ${isExpanded ? "rotate-180" : ""}`}
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M19 9l-7 7-7-7" />
                  </svg>
                </button>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
