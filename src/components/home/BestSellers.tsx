"use client";

import React, { useState, useEffect, useRef } from "react";
import { productsData } from "@/data/products";
import ProductCard from "../products/ProductCard";
import SectionHeader from "../ui/SectionHeader";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

export default function BestSellers() {
  const categories = [
    { id: "spices", name: "Spices" },
    { id: "nuts-seeds", name: "Nuts & Seeds" },
    { id: "oils", name: "Cold-Pressed Oils" },
    { id: "pickles", name: "Homemade Pickles" },
    { id: "fragrances", name: "Natural Fragrances" },
  ];

  const [activeTab, setActiveTab] = useState("spices");
  const containerRef = useRef<HTMLElement>(null);
  const gridRef = useRef<HTMLDivElement>(null);

  // Dynamically filter products using the correct category references
  const getFilteredProducts = () => {
    return productsData.filter((p) => p.categoryRef === activeTab).slice(0, 5);
  };

  const filteredItems = getFilteredProducts();

  // Scroll reveal on mount
  useEffect(() => {
    if (containerRef.current) {
      const header = containerRef.current.querySelector(".bestsellers-header");
      const tabs = containerRef.current.querySelector(".bestsellers-tabs");

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: containerRef.current,
          start: "top 85%",
          toggleActions: "play none none none",
        },
      });

      tl.fromTo(
        header,
        { opacity: 0, y: 15 },
        { opacity: 1, y: 0, duration: 0.5, ease: "power2.out" }
      ).fromTo(
        tabs,
        { opacity: 0, y: 10 },
        { opacity: 1, y: 0, duration: 0.5, ease: "power2.out" },
        "-=0.3"
      );
    }
  }, []);

  // Stagger entrance animation when tab changes
  useEffect(() => {
    if (gridRef.current) {
      const cards = gridRef.current.children;
      gsap.fromTo(
        cards,
        { opacity: 0, scale: 0.98, y: 12 },
        {
          opacity: 1,
          scale: 1,
          y: 0,
          duration: 0.45,
          stagger: 0.05,
          ease: "power2.out",
        }
      );
    }
  }, [activeTab]);

  return (
    <section ref={containerRef} className="space-y-6">
      <div className="bestsellers-header opacity-0">
        <SectionHeader title="Weekly Best Selling Items" actionHref="/categories" />
      </div>

      {/* Scrollable Horizontal Tabs */}
      <div className="bestsellers-tabs opacity-0 flex gap-2 overflow-x-auto pb-2 scrollbar-none max-w-full">
        {categories.map((cat) => (
          <button
            key={cat.id}
            onClick={() => setActiveTab(cat.id)}
            className={`whitespace-nowrap px-4.5 py-2.5 rounded-xl text-xs font-bold transition-all cursor-pointer relative ${
              activeTab === cat.id
                ? "bg-[#C28E4A] text-white shadow-sm"
                : "bg-brand-beige text-[#1B3C29] hover:bg-[#DEAA66]/20 border border-[#DEAA66]/20"
            }`}
          >
            {cat.name}
          </button>
        ))}
      </div>

      {/* Grid items */}
      <div
        ref={gridRef}
        className="grid grid-cols-2 md:grid-cols-5 gap-6"
      >
        {filteredItems.map((product) => (
          <ProductCard key={`${activeTab}-${product.id}`} product={product} />
        ))}
      </div>
    </section>
  );
}
