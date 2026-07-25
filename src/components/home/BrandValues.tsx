"use client";

import React, { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

export default function BrandValues() {
  const containerRef = useRef<HTMLElement>(null);
  const cardsRef = useRef<HTMLDivElement>(null);

  const services = [
    {
      id: 1,
      title: "Organic Gift Vouchers",
      desc: "Earn points with every harvest purchase and redeem organic store vouchers.",
      icon: (
        <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.8" d="M12 8v13m0-13V6a2 2 0 112 2h-2zm0 0V5.5A2.5 2.5 0 109.5 8H12zm-7 4h14M5 12a2 2 0 110-4h14a2 2 0 110 4M5 12v7a2 2 0 002 2h10a2 2 0 002-2v-7" />
        </svg>
      ),
    },
    {
      id: 2,
      title: "Pure Sourced Gift Cards",
      desc: "Gift natural wellness and heritage flavors with our e-gift cards.",
      icon: (
        <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.8" d="M3 10h18M7 15h1m4 0h1m-7 4h12a3 3 0 003-3V8a3 3 0 00-3-3H6a3 3 0 00-3 3v8a3 3 0 003 3z" />
        </svg>
      ),
    },
    {
      id: 3,
      title: "Tabby Split Payment",
      desc: "Split your premium organic orders into 4 easy interest-free installments.",
      icon: (
        <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.8" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
        </svg>
      ),
    },
    {
      id: 4,
      title: "Click & Collect Depots",
      desc: "Order online and collect your heritage batches directly from our local depots.",
      icon: (
        <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.8" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.8" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
        </svg>
      ),
    },
  ];

  useEffect(() => {
    if (containerRef.current && cardsRef.current) {
      const leftCol = containerRef.current.querySelector(".brandvalues-left");
      const cards = cardsRef.current.children;

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: containerRef.current,
          start: "top 85%",
          toggleActions: "play none none none",
        },
      });

      tl.fromTo(
        containerRef.current,
        { opacity: 0, scale: 0.98, y: 30 },
        { opacity: 1, scale: 1, y: 0, duration: 0.7, ease: "power2.out" }
      );

      if (leftCol) {
        tl.fromTo(
          leftCol,
          { opacity: 0, y: 15 },
          { opacity: 1, y: 0, duration: 0.5, ease: "power2.out" },
          "-=0.3"
        );
      }

      if (cards.length > 0) {
        tl.fromTo(
          cards,
          { opacity: 0, y: 20 },
          { opacity: 1, y: 0, duration: 0.5, stagger: 0.08, ease: "power2.out" },
          "-=0.4"
        );
      }
    }
  }, []);

  return (
    <section ref={containerRef} className="bg-brand-beige opacity-0 rounded-3xl p-8 md:p-12 shadow-sm border border-[#DEAA66]/30">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
        {/* Texts */}
        <div className="brandvalues-left opacity-0 lg:col-span-4 space-y-4">
          <h2 className="text-3xl font-sans font-bold text-[#1B3C29] leading-tight">
            We always provide you the best in organic purity
          </h2>
          <p className="text-gray-500 text-xs font-normal leading-relaxed">
            Since 2007, we have been delivering carefully selected spices, cold-pressed oils, and traditional pickles with a commitment to zero adulteration and authentic heritage flavors.
          </p>
        </div>

        {/* Cards */}
        <div ref={cardsRef} className="lg:col-span-8 grid grid-cols-1 sm:grid-cols-2 gap-4">
          {services.map((item) => (
            <div
              key={item.id}
              className="border border-[#DEAA66]/20 hover:border-[#C28E4A] bg-[#FFFDF9] opacity-0 rounded-2xl p-6 flex items-start gap-4 transition-all duration-300 hover:scale-[1.02] hover:shadow-sm group cursor-pointer"
            >
              <div className="p-2.5 bg-[#DEAA66]/10 text-[#C28E4A] rounded-xl group-hover:bg-[#C28E4A]/10 transition-colors">
                {item.icon}
              </div>
              <div className="space-y-1">
                <h3 className="font-sans font-bold text-base text-[#1B3C29] group-hover:text-[#C28E4A] transition-colors">
                  {item.title}
                </h3>
                <p className="text-gray-500 text-xs font-normal leading-normal">
                  {item.desc}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
