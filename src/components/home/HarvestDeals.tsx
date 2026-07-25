"use client";

import React, { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

export default function HarvestDeals() {
  const containerRef = useRef<HTMLDivElement>(null);

  const cards = [
    {
      id: 1,
      title: "Harvest Savings",
      subtitle: "Save $10 on premium heritage dry fruit collections.",
      bgColor: "bg-brand-beige border border-[#DEAA66]/30",
      textColor: "text-[#1B3C29]",
      btnColor: "bg-[#C28E4A] hover:bg-[#B17E3D] text-white",
      graphic: "/images/dry-fruits/dry_fruits.png",
    },
    {
      id: 2,
      title: "Spices 15% Off",
      subtitle: "Traditional stone-ground whole spice canisters.",
      bgColor: "bg-[#FFFDF9] border border-[#DEAA66]/20",
      textColor: "text-[#1B3C29]",
      btnColor: "bg-[#C28E4A] hover:bg-[#B17E3D] text-white",
      graphic: "/images/spices/spices.png",
    },
    {
      id: 3,
      title: "Pure Oils Deal",
      subtitle: "Save up to 20% on wooden cold-pressed organic oils.",
      bgColor: "bg-brand-beige border border-[#DEAA66]/30",
      textColor: "text-[#1B3C29]",
      btnColor: "bg-[#C28E4A] hover:bg-[#B17E3D] text-white",
      graphic: "/images/oils/oils.png",
    },
    {
      id: 4,
      title: "Heritage Pickles",
      subtitle: "BOGO offer on traditional homemade pickles.",
      bgColor: "bg-[#FFFDF9] border border-[#DEAA66]/20",
      textColor: "text-[#1B3C29]",
      btnColor: "bg-[#C28E4A] hover:bg-[#B17E3D] text-white",
      graphic: "/images/pickles/pickles.png",
    },
  ];

  useEffect(() => {
    if (containerRef.current) {
      const cards = containerRef.current.children;

      gsap.fromTo(
        cards,
        { opacity: 0, y: 30 },
        {
          opacity: 1,
          y: 0,
          duration: 0.65,
          stagger: 0.08,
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
    <div
      ref={containerRef}
      className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6"
    >
      {cards.map((card) => (
        <div
          key={card.id}
          className={`${card.bgColor} opacity-0 rounded-2xl p-6 flex flex-col justify-between overflow-hidden relative min-h-[220px] transition-all duration-300 hover:shadow-md hover:-translate-y-0.5 group`}
        >
          {/* Content */}
          <div className="z-10 max-w-[65%] flex flex-col justify-between h-full">
            <div>
              <span className={`text-xl font-sans font-bold ${card.textColor}`}>
                {card.title}
              </span>
              <p className="text-gray-500 text-xs mt-2 font-normal leading-relaxed">
                {card.subtitle}
              </p>
            </div>
            <button className={`mt-5 w-fit px-4 py-2 rounded-xl text-xs font-semibold transition-all shadow-sm cursor-pointer ${card.btnColor}`}>
              Get Deal
            </button>
          </div>

          {/* Graphic Element */}
          <img
            src={card.graphic}
            alt=""
            className="absolute -right-2 -bottom-2 w-28 h-28 object-contain pointer-events-none group-hover:scale-105 transition-transform duration-300"
          />
        </div>
      ))}
    </div>
  );
}
