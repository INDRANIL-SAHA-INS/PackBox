"use client";

import React, { useEffect, useRef } from "react";
import { productsData } from "@/data/products";
import ProductCard from "../products/ProductCard";
import SectionHeader from "../ui/SectionHeader";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

export default function TopSellers() {
  const containerRef = useRef<HTMLElement>(null);
  const gridRef = useRef<HTMLDivElement>(null);

  const bestSellers = productsData.slice(20, 25);

  useEffect(() => {
    if (containerRef.current && gridRef.current) {
      const header = containerRef.current.querySelector(".topsellers-header");
      const items = gridRef.current.children;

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
      );

      tl.fromTo(
        items,
        { opacity: 0, y: 25 },
        {
          opacity: 1,
          y: 0,
          duration: 0.6,
          stagger: 0.08,
          ease: "power3.out",
        },
        "-=0.3"
      );
    }
  }, []);

  return (
    <section ref={containerRef} className="space-y-6">
      <div className="topsellers-header opacity-0">
        <SectionHeader title="Most Selling Products" actionHref="/categories" />
      </div>
      <div
        ref={gridRef}
        className="grid grid-cols-2 md:grid-cols-5 gap-6"
      >
        {bestSellers.map((product) => (
          <ProductCard key={`most-selling-${product.id}`} product={product} />
        ))}
      </div>
    </section>
  );
}
