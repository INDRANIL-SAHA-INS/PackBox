"use client";

import React, { useState, Suspense, useEffect } from "react";
import MainHeader from "@/components/layout/MainHeader";
import Footer from "@/components/layout/Footer";
import ProductCard from "@/components/products/ProductCard";
import { categoriesData } from "@/data/categories";
import { productsData } from "@/data/products";
import { useSearchParams } from "next/navigation";

function CategoriesPageContent() {
  const searchParams = useSearchParams();
  const [selectedCategory, setSelectedCategory] = useState<string>("all");
  const [selectedSub, setSelectedSub] = useState("All Items");
  const [sortBy, setSortBy] = useState("default");

  // Read URL search params on mount or param changes
  useEffect(() => {
    const selectedParam = searchParams.get("selected");
    if (selectedParam) {
      setSelectedCategory(selectedParam);
      // Auto-set the subcategory selection to default for this category
      const subList = subcategories[selectedParam] || subcategories.all;
      setSelectedSub(subList[0]);
    } else {
      setSelectedCategory("all");
      setSelectedSub("All Items");
    }
  }, [searchParams]);

  // Mock subcategories for sidebar matching the refined taxonomy
  const subcategories: Record<string, string[]> = {
    all: ["All Items"],
    spices: ["All Spices", "Whole Spices", "Spice Powders"],
    "nuts-seeds": ["All Nuts & Seeds", "Raw Cashews", "Roasted Cashews", "Almonds", "Pistachios", "Makhana (Lotus Seeds)", "Superfood Seeds", "Exotic Nuts", "Snacks & Chana"],
    "dry-fruits": ["All Dry Fruits", "Dried Fruits", "Raisins & Berries", "Premium Dates"],
    oils: ["All Oils", "Cooking Oils", "Carrier Oils"],
    pickles: ["All Pickles", "Vegetable Pickles"],
    fragrances: ["All Fragrances", "Essential Oils", "Floral Waters", "Natural Essences"],
  };

  const currentSubcategories = subcategories[selectedCategory] || subcategories.all;

  const handleCategoryChange = (catId: string) => {
    setSelectedCategory(catId);
    const newSubs = subcategories[catId] || subcategories.all;
    setSelectedSub(newSubs[0]);
  };

  // Filter and sort products
  const filteredProducts = productsData
    .filter((prod) => {
      // Category filter
      if (selectedCategory !== "all" && prod.categoryRef !== selectedCategory) {
        return false;
      }
      // Subcategory filter
      if (selectedSub && !selectedSub.startsWith("All ")) {
        return prod.subcategoryRef === selectedSub;
      }
      return true;
    })
    .sort((a, b) => {
      if (sortBy === "price-low") return a.price - b.price;
      if (sortBy === "price-high") return b.price - a.price;
      return 0; // default
    });

  return (
    <div className="relative min-h-screen w-full bg-[#E8DCCB] bg-[url('/images/background/parent_body_background.png')] bg-cover bg-fixed bg-center bg-no-repeat">
      {/* Sticky Main Header */}
      <div className="sticky top-0 z-50 bg-[#E8DCCB]/90 backdrop-blur-md py-4 border-b border-[#DEAA66]/10">
        <div className="max-w-[1536px] mx-auto px-4 md:px-8">
          <MainHeader />
        </div>
      </div>

      <div className="max-w-[1536px] mx-auto px-4 md:px-8 pt-4 pb-12">
        <main className="pt-2">
          <div className="grid grid-cols-1 lg:grid-cols-5 gap-8">
            {/* Left Sidebar - Categories & Subcategories */}
            <aside className="lg:col-span-1 space-y-6 lg:sticky lg:top-[160px] lg:self-start lg:max-h-[calc(100vh-12rem)] lg:overflow-y-auto scrollbar-none">
              {/* Category Filter Group */}
              <div className="bg-[#F5F1E8] rounded-2xl p-5 shadow-sm border border-[#DEAA66]/20">
                <h2 className="font-bold text-gray-800 mb-4 font-outfit border-b border-[#DEAA66]/30 pb-2 uppercase tracking-wider text-xs">
                  Main Categories
                </h2>
                <div className="space-y-1">
                  <button
                    onClick={() => handleCategoryChange("all")}
                    className="w-full text-left px-3 py-2.5 rounded-xl text-sm font-semibold transition-all flex items-center gap-3 cursor-pointer text-gray-700 hover:bg-[#E8DCCB]/40"
                  >
                    <div className={`w-4.5 h-4.5 rounded border flex items-center justify-center transition-all shrink-0 ${
                      selectedCategory === "all"
                        ? "bg-[#7A3E1D] border-[#7A3E1D] text-white"
                        : "border-gray-300 bg-white"
                    }`}>
                      {selectedCategory === "all" && (
                        <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M5 13l4 4L19 7" />
                        </svg>
                      )}
                    </div>
                    <span className={selectedCategory === "all" ? "font-bold text-[#7A3E1D]" : ""}>All Departments</span>
                    <span className="text-xs opacity-50 ml-auto font-normal">({productsData.length})</span>
                  </button>
                  {categoriesData.map((cat) => {
                    const count = productsData.filter(p => p.categoryRef === cat.id).length;
                    const isActive = selectedCategory === cat.id;
                    return (
                      <button
                        key={cat.id}
                        onClick={() => handleCategoryChange(cat.id)}
                        className="w-full text-left px-3 py-2.5 rounded-xl text-sm font-semibold transition-all flex items-center gap-3 cursor-pointer text-gray-700 hover:bg-[#E8DCCB]/40"
                      >
                        <div className={`w-4.5 h-4.5 rounded border flex items-center justify-center transition-all shrink-0 ${
                          isActive
                            ? "bg-[#7A3E1D] border-[#7A3E1D] text-white"
                            : "border-gray-300 bg-white"
                        }`}>
                          {isActive && (
                            <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M5 13l4 4L19 7" />
                            </svg>
                          )}
                        </div>
                        <span className={isActive ? "font-bold text-[#7A3E1D]" : ""}>{cat.title}</span>
                        <span className="text-xs opacity-50 ml-auto font-normal">({count})</span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Subcategories (Sidebar accordion) */}
              <div className="bg-[#F5F1E8] rounded-2xl p-5 shadow-sm border border-[#DEAA66]/20">
                <h2 className="font-bold text-gray-800 mb-4 font-outfit border-b border-[#DEAA66]/30 pb-2 uppercase tracking-wider text-xs">
                  Filter By Subcategory
                </h2>
                <div className="space-y-1">
                  {currentSubcategories.map((sub) => {
                    const count = productsData.filter(p => {
                      if (selectedCategory !== "all" && p.categoryRef !== selectedCategory) return false;
                      if (sub !== "All Items" && !sub.startsWith("All ") && p.subcategoryRef !== sub) return false;
                      return true;
                    }).length;
                    const isActive = selectedSub === sub;

                    return (
                      <button
                        key={sub}
                        onClick={() => setSelectedSub(sub)}
                        className="w-full text-left px-3 py-2.5 rounded-xl text-sm font-medium transition-all flex items-center gap-3 cursor-pointer text-gray-600 hover:bg-[#E8DCCB]/30"
                      >
                        <div className={`w-4 h-4 rounded border flex items-center justify-center transition-all shrink-0 ${
                          isActive
                            ? "bg-[#7A3E1D] border-[#7A3E1D] text-white"
                            : "border-gray-300 bg-white"
                        }`}>
                          {isActive && (
                            <svg className="w-2.5 h-2.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3.5" d="M5 13l4 4L19 7" />
                            </svg>
                          )}
                        </div>
                        <span className={isActive ? "font-bold text-[#7A3E1D]" : ""}>{sub}</span>
                        <span className="text-xs opacity-50 ml-auto font-normal">({count})</span>
                      </button>
                    );
                  })}
                </div>
              </div>
            </aside>

            {/* Right Side - Product Grid */}
            <section className="lg:col-span-4 space-y-6">
              {/* Sticky Secondary Header (Toolbar filters) */}
              <div className="sticky top-[88px] z-40 bg-[#E8DCCB]/90 backdrop-blur-md py-2.5">
                <div className="bg-[#F5F1E8] rounded-2xl p-4 flex flex-col md:flex-row md:items-center justify-between gap-4 shadow-sm border border-[#DEAA66]/20">
                  <div className="text-sm text-gray-600">
                    Showing <span className="font-bold text-gray-800">{filteredProducts.length}</span> products in{" "}
                    <span className="font-bold text-[#7A3E1D]">
                      {selectedCategory === "all" ? "All Departments" : categoriesData.find(c => c.id === selectedCategory)?.title}
                    </span>
                  </div>

                  <div className="flex items-center gap-3">
                    <span className="text-xs text-gray-500 font-semibold uppercase">Sort By:</span>
                    <select
                      value={sortBy}
                      onChange={(e) => setSortBy(e.target.value)}
                      className="bg-white border border-[#DEAA66]/30 rounded-xl px-3 py-1.5 text-sm text-gray-700 outline-none focus:ring-1 focus:ring-[#7A3E1D]"
                    >
                      <option value="default">Default Features</option>
                      <option value="price-low">Price: Low to High</option>
                      <option value="price-high">Price: High to Low</option>
                    </select>
                  </div>
                </div>
              </div>

              {/* Products Grid */}
              <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
                {filteredProducts.map((product) => (
                  <ProductCard key={product.id} product={product} />
                ))}
              </div>
            </section>
          </div>
        </main>

        <Footer />
      </div>
    </div>
  );
}

export default function CategoriesPage() {
  return (
    <Suspense fallback={<div className="min-h-screen bg-[#E8DCCB] flex items-center justify-center font-bold text-gray-800 text-lg">Loading Shop...</div>}>
      <CategoriesPageContent />
    </Suspense>
  );
}

