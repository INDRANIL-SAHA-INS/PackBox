"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";

export default function HeroBanner() {
  const containerRef = useRef<HTMLElement>(null);
  const headingRef = useRef<HTMLHeadingElement>(null);
  const paragraphRef = useRef<HTMLParagraphElement>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);
  const imageRef = useRef<HTMLImageElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Entrance Timeline for text elements
      const tl = gsap.timeline({ defaults: { ease: "power3.out" } });

      tl.fromTo(
        headingRef.current,
        { y: 35, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.9, delay: 0.1 }
      )
        .fromTo(
          paragraphRef.current,
          { y: 25, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.7 },
          "-=0.5"
        )
        .fromTo(
          buttonRef.current,
          { y: 20, opacity: 0, scale: 0.95 },
          { y: 0, opacity: 1, scale: 1, duration: 0.6 },
          "-=0.4"
        );

      // Continuous floating idle animation for the banner image
      if (imageRef.current) {
        gsap.to(imageRef.current, {
          y: -16,
          rotation: 0.5,
          duration: 3,
          repeat: -1,
          yoyo: true,
          ease: "sine.inOut",
        });
      }
    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <>
      {/* Normalized SVG Clip-Path Definition for Organic Bottom Curve */}
      <svg className="absolute w-0 h-0 pointer-events-none" aria-hidden="true">
        <defs>
          <clipPath id="hero-organic-curve" clipPathUnits="objectBoundingBox">
            <path d="M 0,0 L 1,0 L 1,0.85 C 0.82 0.99, 0.64 0.82, 0.44 0.94 C 0.24 1.02, 0.1 0.94, 0 0.94 Z" />
          </clipPath>
        </defs>
      </svg>

      <section
        ref={containerRef}
        className="relative w-full max-w-[1536px] mx-auto min-h-[460px] md:min-h-[500px] flex items-center bg-gradient-to-r from-[#DEAA66] via-[#D4943E] to-[#C27E2B] rounded-t-[24px] shadow-[0_10px_30px_rgba(0,0,0,0.08)] overflow-hidden"
        style={{
          clipPath: "url(#hero-organic-curve)",
          WebkitClipPath: "url(#hero-organic-curve)",
        }}
        data-purpose="hero-banner"
      >
        {/* Animated Background & Products Image */}
        <img
          ref={imageRef}
          alt="Nature's Pantry Hero Banner"
          className="absolute inset-0 w-full h-full object-cover object-right pointer-events-none origin-center"
          src="/images/banners/banner.png"
        />

        {/* Left Column Text Stack (Responsive padding and widths) */}
        <div className="relative z-10 px-6 sm:px-12 md:pl-16 md:pr-6 pt-8 pb-16 md:pt-6 md:pb-20 w-full md:w-[45%] flex flex-col items-start justify-start">
          <h1
            ref={headingRef}
            className="font-sans text-3xl sm:text-4xl md:text-[44px] text-[#FFFDF9] leading-[1.2] font-bold tracking-tight"
          >
            Taste the Heritage,
            <br />
            Feel the Harmony
          </h1>
          <p
            ref={paragraphRef}
            className="font-sans text-[15px] md:text-[16px] text-white/85 mt-4 mb-7 max-w-[420px] font-normal leading-relaxed"
          >
            Discover curated dry fruits, aromatic spices, pure oils, and
            traditional pickles. Directly from the source.
          </p>
          <button
            ref={buttonRef}
            className="text-[#FFFDF9] text-[15px] font-semibold px-9 py-3.5 rounded-xl transition-all duration-300 hover:brightness-105 hover:scale-[1.02] active:scale-95 cursor-pointer shadow-[0_4px_14px_rgba(74,35,6,0.3)]"
            style={{
              background:
                "linear-gradient(135deg, #7A3E1D 0%, #964B00 45%, #B86B28 72%, #68300E 100%)",
              boxShadow:
                "inset 0 1px 1px rgba(255, 255, 255, 0.25), 0 4px 14px rgba(74, 35, 6, 0.3)",
            }}
          >
            Shop Now
          </button>
        </div>
      </section>
    </>
  );
}
