"use client";

import React, { useEffect, useRef } from "react";
import { categoriesData } from "@/data/categories";
import CategoryCard from "./CategoryCard";
import gsap from "gsap";

export default function CategoryGrid() {
  const containerRef = useRef<HTMLElement>(null);

  useEffect(() => {
    if (containerRef.current) {
      const cards = containerRef.current.children;
      // Stagger entrance on mount (first page load/refresh)
      gsap.fromTo(
        cards,
        { opacity: 0, y: 20 },
        {
          opacity: 1,
          y: 0,
          duration: 0.6,
          stagger: 0.08,
          ease: "power2.out",
          delay: 0.2, // slightly after hero banner text triggers
        }
      );
    }
  }, []);

  return (
    <section
      ref={containerRef}
      className="mt-12 grid grid-cols-2 sm:grid-cols-4 md:grid-cols-7 gap-4"
      data-purpose="category-navigation"
    >
      {categoriesData.map((cat) => (
        <div key={cat.id} className="opacity-0">
          <CategoryCard category={cat} />
        </div>
      ))}
      <div className="opacity-0">
        <CategoryCard isSeeAll />
      </div>
    </section>
  );
}
