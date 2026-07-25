"use client";

import React, { useState, useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

export default function HarvestSpotlight() {
  const [selectedImageIdx, setSelectedImageIdx] = useState(0);
  const [time, setTime] = useState({ hours: 48, minutes: 24, seconds: 15 });
  const containerRef = useRef<HTMLElement>(null);

  const spotlightDeals = [
    {
      title: "Gilded Saffron & Spices",
      category: "Spices & Seasonings",
      image: "/images/spices/spices.png",
      price: "$24.99",
      oldPrice: "$30.00",
      desc: "Hand-harvested spices carrying intense aroma, deep natural color, and robust therapeutic values, directly sourced to elevate your culinary experience.",
      tag: "100g sealed jar",
    },
    {
      title: "Handpicked Premium Nuts",
      category: "Nuts & Seeds",
      image: "/images/nuts/nuts.png",
      price: "$18.50",
      oldPrice: "$22.00",
      desc: "Indulge in our premium quality, crisp, and organic nuts sourced directly from organic heritage farms for your perfect health.",
      tag: "500g vacuum pack",
    },
    {
      title: "Naturally Sun-Dried Fruits",
      category: "Dry Fruits & Treats",
      image: "/images/dry-fruits/dry_fruits.png",
      price: "$15.99",
      oldPrice: "$20.00",
      desc: "Naturally sun-dried sweet delights, fully organic and free from sulfur or artificial preservatives, bringing direct natural vitamins to you.",
      tag: "250g premium pouch",
    },
    {
      title: "Homemade Traditional Pickles",
      category: "Spiced Pickles",
      image: "/images/pickles/pickles.png",
      price: "$9.99",
      oldPrice: "$12.50",
      desc: "Pickled using generation-old family recipes and pure cold-pressed mustard oil, bringing authentic Indian grandma heritage to your table.",
      tag: "400g glass jar",
    },
  ];

  const currentDeal = spotlightDeals[selectedImageIdx];

  useEffect(() => {
    const timer = setInterval(() => {
      setTime((prev) => {
        if (prev.seconds > 0) {
          return { ...prev, seconds: prev.seconds - 1 };
        } else if (prev.minutes > 0) {
          return { ...prev, minutes: prev.minutes - 1, seconds: 59 };
        } else if (prev.hours > 0) {
          return { hours: prev.hours - 1, minutes: 59, seconds: 59 };
        }
        return prev;
      });
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  useEffect(() => {
    if (containerRef.current) {
      const leftCol = containerRef.current.querySelector(".spotlight-left");
      const rightCol = containerRef.current.querySelector(".spotlight-right");

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: containerRef.current,
          start: "top 80%",
          toggleActions: "play none none none",
        },
      });

      tl.fromTo(
        containerRef.current,
        { opacity: 0, scale: 0.97 },
        { opacity: 1, scale: 1, duration: 0.6, ease: "power2.out" }
      );

      if (leftCol) {
        tl.fromTo(
          leftCol,
          { opacity: 0, x: -30 },
          { opacity: 1, x: 0, duration: 0.7, ease: "power2.out" },
          "-=0.3"
        );
      }

      if (rightCol) {
        tl.fromTo(
          rightCol,
          { opacity: 0, x: 30 },
          { opacity: 1, x: 0, duration: 0.7, ease: "power2.out" },
          "-=0.7"
        );
      }
    }
  }, []);

  return (
    <section ref={containerRef} className="bg-brand-beige opacity-0 rounded-3xl p-6 md:p-8 shadow-sm border border-[#DEAA66]/20">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
        {/* Carousel & Images */}
        <div className="spotlight-left opacity-0 flex flex-col gap-4">
          <div className="relative bg-[#FFFDF9] rounded-2xl p-6 border border-[#DEAA66]/20 flex items-center justify-center min-h-[300px] overflow-hidden group">
            {/* Terracotta Discount Badge */}
            <span className="absolute top-4 left-4 bg-[#7A3E1D] text-[#FFFDF9] font-bold text-xs px-3.5 py-1.5 rounded-full shadow-sm tracking-wider">
              LIMITED SPOTLIGHT DEAL
            </span>

            <img
              src={currentDeal.image}
              alt={currentDeal.title}
              className="max-h-[300px] object-contain transition-all duration-500 group-hover:scale-105"
            />
          </div>

          {/* Image switchers */}
          <div className="grid grid-cols-4 gap-3">
            {spotlightDeals.map((deal, idx) => (
              <button
                key={idx}
                onClick={() => setSelectedImageIdx(idx)}
                className={`bg-[#FFFDF9] rounded-xl p-2 border-2 transition-all cursor-pointer ${
                  selectedImageIdx === idx ? "border-[#7A3E1D] ring-2 ring-[#7A3E1D]/15" : "border-transparent hover:border-gray-200"
                }`}
              >
                <img src={deal.image} className="h-10 w-full object-contain opacity-80 hover:opacity-100 transition-opacity" alt="" />
              </button>
            ))}
          </div>
        </div>

        {/* Product Details & Countdown */}
        <div className="spotlight-right opacity-0 flex flex-col gap-6">
          <div className="space-y-3">
            <div className="flex items-center gap-3">
              <span className="text-xs font-black text-[#7A3E1D] uppercase tracking-widest font-sans">
                {currentDeal.category}
              </span>
              {/* Saffron Ochre Countdown */}
              <div className="bg-[#DEAA66]/20 text-[#7A3E1D] border border-[#DEAA66]/30 font-bold px-3.5 py-1 rounded-full text-xs flex items-center gap-1.5 shadow-sm">
                <span className="animate-pulse w-2 h-2 rounded-full bg-[#7A3E1D]"></span>
                <span className="font-mono">
                  {String(time.hours).padStart(2, "0")}h : {String(time.minutes).padStart(2, "0")}m : {String(time.seconds).padStart(2, "0")}s
                </span>
              </div>
            </div>

            <h2 className="text-2xl md:text-3xl font-sans font-bold text-[#1B3C29] leading-tight">
              {currentDeal.title}
            </h2>

            <div className="flex items-center gap-3">
              <span className="text-amber-600 font-bold text-xs bg-amber-50 px-2 py-0.5 rounded border border-amber-100">
                ★ 4.9
              </span>
              <span className="text-xs text-gray-500 font-medium">(412 Verified Reviews)</span>
            </div>
          </div>

          <p className="text-gray-600 text-[14px] leading-relaxed font-normal min-h-[60px]">
            {currentDeal.desc}
          </p>

          <div className="flex items-baseline gap-3">
            <span className="text-3xl font-bold text-[#1B3C29]">{currentDeal.price}</span>
            <span className="text-gray-400 text-sm line-through">{currentDeal.oldPrice}</span>
            <span className="text-xs text-gray-500 font-bold uppercase bg-[#DEAA66]/20 border border-[#DEAA66]/20 px-2.5 py-1 rounded-lg">
              {currentDeal.tag}
            </span>
          </div>

          <div className="space-y-3">
            <button
              className="w-full text-[#FFFDF9] text-[15px] font-semibold py-3.5 rounded-xl transition-all duration-300 hover:brightness-105 hover:scale-[1.01] active:scale-98 cursor-pointer shadow-[0_4px_14px_rgba(74,35,6,0.2)]"
              style={{
                background: "linear-gradient(135deg, #7A3E1D 0%, #964B00 45%, #B86B28 72%, #68300E 100%)",
                boxShadow: "inset 0 1px 1px rgba(255, 255, 255, 0.2), 0 4px 12px rgba(74, 35, 6, 0.2)",
              }}
            >
              Add to Cart
            </button>

            <div className="grid grid-cols-2 gap-3">
              <button className="border border-[#7A3E1D] text-[#7A3E1D] hover:bg-[#7A3E1D]/5 font-semibold py-2.5 rounded-xl transition-all text-xs cursor-pointer">
                Buy with Tamara
              </button>
              <button className="border border-gray-300 hover:border-[#7A3E1D] hover:text-[#7A3E1D] text-gray-500 font-semibold py-2.5 rounded-xl transition-all text-xs cursor-pointer">
                ❤ Add to Wishlist
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
