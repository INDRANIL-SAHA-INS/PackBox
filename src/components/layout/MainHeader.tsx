"use client";

import React, { useEffect, useRef } from "react";
import SearchBar from "./SearchBar";
import CartBadge from "./CartBadge";
import Link from "next/link";
import gsap from "gsap";

export default function MainHeader() {
  const headerRef = useRef<HTMLElement>(null);

  useEffect(() => {
    if (headerRef.current) {
      gsap.fromTo(
        headerRef.current,
        { opacity: 0, y: -25 },
        { opacity: 1, y: 0, duration: 0.7, ease: "power3.out", delay: 0.1 }
      );
    }
  }, []);

  return (
    <header
      ref={headerRef}
      className="w-full opacity-0 px-4 md:px-6 py-3 md:py-3.5 bg-[#B5672E] rounded-2xl flex flex-col md:flex-row md:items-center justify-between gap-3 md:gap-4 shadow-md"
      data-purpose="site-header"
    >
      {/* Top Row / Desktop Left Container */}
      <div className="flex items-center justify-between md:justify-start w-full md:w-auto gap-4 md:gap-6">
        {/* Hamburger Menu & Logo */}
        <div className="flex items-center gap-3 sm:gap-4">
          <button className="text-white hover:opacity-80 transition-opacity p-1">
            <svg
              className="h-6 w-6"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                d="M4 6h16M4 12h16M4 18h16"
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
              ></path>
            </svg>
          </button>

          {/* Minimal Sprout Cart Logo with Pack Box Brand Name */}
          <Link href="/" className="flex items-center gap-2 cursor-pointer select-none">
            <div className="relative flex items-center justify-center">
              <svg
                className="w-6 h-6 sm:w-7 sm:h-7 text-white"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
                xmlns="http://www.w3.org/2000/svg"
              >
                {/* Green Sprout Leaf */}
                <path
                  d="M12 2C12 2 13 4 11 6C9 8 12 10 12 10"
                  stroke="#4ADE80"
                  strokeWidth="2"
                  strokeLinecap="round"
                />
                <path
                  d="M12 4C14 3 16 5 15 7C14 9 12 10 12 10"
                  stroke="#22C55E"
                  strokeWidth="2"
                  strokeLinecap="round"
                />
                {/* Cart Body */}
                <path
                  d="M4 8h16l-2 7H6L4 8z"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                {/* Handle */}
                <path
                  d="M4 8L2 5"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                />
                {/* Wheels */}
                <circle cx="8" cy="18" r="1.5" fill="currentColor" />
                <circle cx="16" cy="18" r="1.5" fill="currentColor" />
              </svg>
            </div>
            <span className="font-outfit text-white font-medium text-xl sm:text-2xl tracking-normal">
              Pack Box
            </span>
          </Link>
        </div>

        {/* Search Bar (Desktop) */}
        <div className="hidden md:block">
          <SearchBar />
        </div>

        {/* Mobile Cart & Profile */}
        <div className="flex items-center gap-3 md:hidden">
          <CartBadge count={0} />
          <div className="w-8 h-8 sm:w-9 sm:h-9 rounded-full overflow-hidden border-2 border-white cursor-pointer shadow-sm">
            <img
              alt="User Profile"
              className="w-full h-full object-cover"
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuBMWRbAVv-OZrks1b5HLpQj6rDD1zsCxonVVLXeNVeg_zK8bSNELT15ckBzDqU1P8K6rHa3BWiSfT4RKWYGFv9RfO2G-EaFqnFu3iuH-j-M_qbZQwEAmZxN1W9PMUsggI_XeYXw0OrhZ880-UhR1PDFv7iI-biU4CTFq9mlP7CzFquruPV-ma_nHd3m_00jlR-ZCaqTiz_08vLBcOkhZfD2kiT1oEHFlbNIZGBiYX8pBTevtctX9yWDXKgjQrG_oL48JAOYpAUxAmdj"
            />
          </div>
        </div>
      </div>

      {/* Mobile Search Bar (Full Width) */}
      <div className="w-full md:hidden">
        <SearchBar className="w-full" />
      </div>

      {/* Right: Navigation Tabs + Cart & Profile (Desktop) */}
      <div className="hidden md:flex items-center gap-6 lg:gap-8">
        <nav className="hidden lg:flex items-center gap-6 text-base font-semibold text-white/95">
          <Link href="/blogs" className="hover:text-white transition-colors">
            Blogs
          </Link>
          <Link href="/contact" className="hover:text-white transition-colors">
            Contact
          </Link>
          <Link href="/team" className="hover:text-white transition-colors">
            Team
          </Link>
        </nav>

        <div className="flex items-center gap-3">
          <CartBadge count={0} />
          <div className="w-9 h-9 rounded-full overflow-hidden border-2 border-white cursor-pointer shadow-sm">
            <img
              alt="User Profile"
              className="w-full h-full object-cover"
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuBMWRbAVv-OZrks1b5HLpQj6rDD1zsCxonVVLXeNVeg_zK8bSNELT15ckBzDqU1P8K6rHa3BWiSfT4RKWYGFv9RfO2G-EaFqnFu3iuH-j-M_qbZQwEAmZxN1W9PMUsggI_XeYXw0OrhZ880-UhR1PDFv7iI-biU4CTFq9mlP7CzFquruPV-ma_nHd3m_00jlR-ZCaqTiz_08vLBcOkhZfD2kiT1oEHFlbNIZGBiYX8pBTevtctX9yWDXKgjQrG_oL48JAOYpAUxAmdj"
            />
          </div>
        </div>
      </div>
    </header>
  );
}
