"use client";

import React, { useState, use } from "react";
import MainHeader from "@/components/layout/MainHeader";
import Footer from "@/components/layout/Footer";
import { productsData } from "@/data/products";
import { useCart } from "@/context/CartContext";
import Link from "next/link";

interface PageProps {
  params: Promise<{
    id: string;
  }>;
}

export default function ProductDetailPage({ params }: PageProps) {
  const { id } = use(params);
  const { items, addToCart, updateQuantity } = useCart();

  // Find product by matching parent ID or variant ID
  const product = productsData.find((p) => p.id === id || p.variants?.some(v => v.id === id));

  // Determine initial selected variant (match variant ID, or first variant, or null)
  const initialVariant = product?.variants?.find(v => v.id === id) || product?.variants?.[0] || null;
  const [selectedVariant, setSelectedVariant] = useState(initialVariant);

  if (!product) {
    return (
      <div className="min-h-screen bg-[#E8DCCB] flex flex-col justify-between">
        <div className="max-w-[1536px] mx-auto px-4 md:px-8 pt-4 w-full">
          <MainHeader />
          <div className="text-center py-20">
            <h1 className="text-3xl font-bold text-gray-800">Product Not Found</h1>
            <p className="text-gray-500 mt-2">The product you are looking for does not exist or has been removed.</p>
            <Link
              href="/"
              className="mt-6 inline-block bg-[#7A3E1D] text-white px-6 py-2.5 rounded-xl font-semibold hover:bg-[#68300E] transition-all"
            >
              Back to Home
            </Link>
          </div>
        </div>
        <Footer />
      </div>
    );
  }

  const currentWeight = selectedVariant ? selectedVariant.weight : product.weight;
  const currentPrice = selectedVariant ? selectedVariant.price : product.price;
  const currentVariantId = selectedVariant ? selectedVariant.id : product.id;

  // Cart quantity for current variant
  const cartItem = items.find((item) => item.product.id === currentVariantId);
  const quantity = cartItem ? cartItem.quantity : 0;

  return (
    <div className="relative min-h-screen w-full bg-[#E8DCCB] bg-[url('/images/background/parent_body_background.png')] bg-cover bg-fixed bg-center bg-no-repeat">
      <div className="max-w-[1536px] mx-auto px-4 md:px-8 pt-4 space-y-6">
        <MainHeader />

        <main className="bg-[#F5F1E8] rounded-3xl p-6 md:p-12 shadow-lg border border-[#DEAA66]/20">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
            {/* Product Image Section */}
            <div className="flex flex-col gap-4">
              <div className="bg-white rounded-2xl p-8 flex items-center justify-center border border-gray-100 shadow-sm relative overflow-hidden group">
                {product.discountPercent && (
                  <span className="absolute top-4 left-4 bg-red-500 text-white text-xs font-bold px-3 py-1 rounded-full uppercase">
                    {product.discountPercent}% OFF
                  </span>
                )}
                <img
                  src={product.imageUrl}
                  alt={product.title}
                  className="w-full max-h-[400px] object-contain transition-transform duration-300 group-hover:scale-105"
                />
              </div>

              {/* Thumbnails (Mocked) */}
              <div className="grid grid-cols-4 gap-4">
                {[1, 2, 3, 4].map((i) => (
                  <div
                    key={i}
                    className={`bg-white rounded-xl p-2 border cursor-pointer hover:border-[#7A3E1D] transition-all ${
                      i === 1 ? "border-[#7A3E1D] ring-2 ring-[#7A3E1D]/20" : "border-gray-150"
                    }`}
                  >
                    <img src={product.imageUrl} alt="" className="w-full h-16 object-contain opacity-80" />
                  </div>
                ))}
              </div>
            </div>

            {/* Product Details Section */}
            <div className="flex flex-col justify-between">
              <div>
                <nav className="text-xs text-gray-500 font-semibold mb-3 flex items-center gap-1.5 uppercase tracking-wide">
                  <Link href="/" className="hover:text-[#7A3E1D]">Home</Link>
                  <span>/</span>
                  <Link href="/categories" className="hover:text-[#7A3E1D]">Shop</Link>
                  <span>/</span>
                  <span className="text-gray-800">{product.title}</span>
                </nav>

                <h1 className="text-3xl md:text-4xl font-playfair font-bold text-gray-800 leading-tight">
                  {product.title}
                </h1>

                <div className="flex items-center gap-4 mt-3">
                  <div className="flex items-center text-amber-500 font-bold text-sm bg-amber-50 px-2.5 py-1 rounded-lg">
                    ★ {product.rating || "4.8"}
                  </div>
                  <span className="text-xs text-gray-500 font-medium">({product.reviewsCount || "120"} Customer Reviews)</span>
                </div>

                <div className="mt-6 flex items-baseline gap-3">
                  <span className="text-3xl font-bold text-[#7A3E1D]">${currentPrice.toFixed(2)}</span>
                  <span className="text-xs text-gray-500 font-bold uppercase tracking-wider bg-gray-200/60 px-2 py-0.5 rounded">
                    {currentWeight}
                  </span>
                </div>

                {/* Variant Selector */}
                {product.variants && product.variants.length > 1 && (
                  <div className="mt-6">
                    <span className="text-xs text-gray-500 font-bold uppercase tracking-wider block mb-2">
                      Select Packaging:
                    </span>
                    <div className="flex gap-2 flex-wrap">
                      {product.variants.map((v) => (
                        <button
                          key={v.id}
                          onClick={() => setSelectedVariant(v)}
                          className={`px-4 py-2.5 rounded-xl text-xs font-bold transition-all border cursor-pointer ${
                            selectedVariant?.id === v.id
                              ? "bg-[#7A3E1D] text-white border-[#7A3E1D] shadow-sm"
                              : "bg-white text-gray-700 border-gray-200 hover:border-gray-300"
                          }`}
                        >
                          {v.weight}
                        </button>
                      ))}
                    </div>
                  </div>
                )}

                <p className="text-gray-600 mt-6 text-sm leading-relaxed">
                  {product.description ||
                    "Indulge in premium quality organic spices, handpicked nuts, and traditional cold-pressed herbal products. Sourced directly from local farmers using sustainable agricultural methods, preserving heritage flavors and absolute purity for your health."}
                </p>
              </div>

              <div className="mt-8 space-y-4">
                {quantity === 0 ? (
                  <button
                    onClick={() => {
                      const targetProduct = selectedVariant
                        ? { ...product, id: selectedVariant.id, weight: selectedVariant.weight, price: selectedVariant.price }
                        : product;
                      addToCart(targetProduct, 1);
                    }}
                    className="w-full bg-[#7A3E1D] hover:bg-[#68300E] text-white font-bold py-3.5 px-6 rounded-xl transition-all shadow-md hover:shadow-lg flex items-center justify-center gap-3 cursor-pointer"
                  >
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z"></path>
                    </svg>
                    <span>Add to Bucket</span>
                  </button>
                ) : (
                  <div className="flex items-center justify-between bg-white border border-[#DEAA66]/30 rounded-xl p-2 w-full md:max-w-xs shadow-xs">
                    <button
                      onClick={() => updateQuantity(currentVariantId, quantity - 1)}
                      className="w-9 h-9 rounded-lg border border-gray-200 flex items-center justify-center text-gray-600 hover:bg-gray-50 active:scale-95 transition-all cursor-pointer"
                      aria-label="Decrease quantity"
                    >
                      <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <line x1="5" y1="12" x2="19" y2="12" strokeWidth="3" strokeLinecap="round" />
                      </svg>
                    </button>
                    <span className="text-sm font-bold text-gray-800">{quantity} in Bucket</span>
                    <button
                      onClick={() => updateQuantity(currentVariantId, quantity + 1)}
                      className="w-9 h-9 rounded-lg border border-gray-200 flex items-center justify-center text-gray-600 hover:bg-gray-50 active:scale-95 transition-all cursor-pointer"
                      aria-label="Increase quantity"
                    >
                      <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <line x1="12" y1="5" x2="12" y2="19" strokeWidth="3" strokeLinecap="round" />
                        <line x1="5" y1="12" x2="19" y2="12" strokeWidth="3" strokeLinecap="round" />
                      </svg>
                    </button>
                  </div>
                )}

                <div className="grid grid-cols-2 gap-4">
                  <button className="border border-[#7A3E1D] text-[#7A3E1D] hover:bg-[#7A3E1D]/5 font-semibold py-2.5 rounded-xl transition-all text-xs cursor-pointer">
                    Buy with Tamara
                  </button>
                  <button className="border border-gray-300 hover:border-red-400 hover:text-red-500 text-gray-600 font-semibold py-2.5 rounded-xl transition-all text-xs flex items-center justify-center gap-2 cursor-pointer">
                    ❤ Add to Wishlist
                  </button>
                </div>
              </div>
            </div>
          </div>
        </main>

        <Footer />
      </div>
    </div>
  );
}

