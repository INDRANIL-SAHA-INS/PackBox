"use client";

import React, { useEffect, useRef } from "react";
import { productsData } from "@/data/products";
import ProductCard from "@/components/products/ProductCard";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

export default function YouMightNeed() {
  const containerRef = useRef<HTMLDivElement>(null);

  // Get exactly 15 unique products by filtering out overlapping name keywords (e.g., preventing multiple cashews, almonds)
  const getUniqueShowcaseProducts = () => {
    const seenWords = new Set<string>();
    const ignoreWords = new Set(["and", "or", "in", "with", "of", "to", "for", "the", "a", "an", "shop", "local", "nature", "organic", "premium"]);
    const uniqueList: typeof productsData = [];

    for (const prod of productsData) {
      if (uniqueList.length >= 10) break;

      const words = prod.title
        .toLowerCase()
        .replace(/[^\w\s]/g, " ")
        .split(/\s+/)
        .filter(w => w.length > 2 && !ignoreWords.has(w));

      const hasOverlap = words.some(w => seenWords.has(w));

      if (!hasOverlap) {
        uniqueList.push(prod);
        words.forEach(w => seenWords.add(w));
      }
    }

    // Fallback if we didn't get enough unique items (though 153 products will easily yield 10)
    if (uniqueList.length < 10) {
      const remaining = productsData.filter(p => !uniqueList.includes(p));
      return [...uniqueList, ...remaining].slice(0, 10);
    }

    return uniqueList;
  };

  const displayedProducts = getUniqueShowcaseProducts();

  useEffect(() => {
    if (containerRef.current) {
      const cards = containerRef.current.children;

      gsap.fromTo(
        cards,
        { opacity: 0, y: 25 },
        {
          opacity: 1,
          y: 0,
          duration: 0.6,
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
      className="grid grid-cols-2 md:grid-cols-5 gap-6"
      data-purpose="product-grid"
    >
      {displayedProducts.map((product) => (
        <div key={product.id} className="opacity-0">
          <ProductCard product={product} />
        </div>
      ))}
    </div>
  );
}
