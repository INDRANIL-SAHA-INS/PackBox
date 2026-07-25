"use client";

import React from "react";
import { Product } from "@/types";
import { useCart } from "@/context/CartContext";

interface ProductCardProps {
  product: Product;
}

export default function ProductCard({ product }: ProductCardProps) {
  const { items, addToCart, updateQuantity } = useCart();

  // If the product has variants, use the first variant as the default for the card
  const defaultVariant = product.variants && product.variants.length > 0 ? product.variants[0] : null;
  const targetId = defaultVariant ? defaultVariant.id : product.id;
  const targetWeight = defaultVariant ? defaultVariant.weight : product.weight;
  const targetPrice = defaultVariant ? defaultVariant.price : product.price;

  const cartItem = items.find((item) => item.product.id === targetId);
  const quantity = cartItem ? cartItem.quantity : 0;

  // Split price into integer and decimal parts
  const integerPart = Math.floor(targetPrice);
  const decimalPart = (targetPrice % 1).toFixed(2).slice(2);

  return (
    <div className="w-full max-w-[200px] h-[385px] mx-auto filter drop-shadow-[0_8px_25px_rgba(0,0,0,0.05)] relative group">
      {/* Invisible SVG ClipPath Definitions */}
      <svg width="0" height="0" className="absolute">
        <defs>
          {/* Card Outer Contour */}
          <clipPath id="card-outer-curve" clipPathUnits="objectBoundingBox">
            <path d="M 0,0.04 C 0,0.02 0.02,0 0.05,0 L 0.95,0 C 0.98,0 1,0.02 1,0.04 L 1,0.92 Q 0.5,0.99 0,0.92 Z" />
          </clipPath>

          {/* Dual-Curved Button ClipPath */}
          <clipPath id="button-dual-curve" clipPathUnits="objectBoundingBox">
            <path d="M 0.06,0.12 Q 0.5,0.28 0.94,0.12 C 0.98,0.12 1,0.20 1,0.30 L 1,0.65 C 1,0.75 0.98,0.80 0.94,0.82 Q 0.5,0.98 0.06,0.82 C 0.02,0.80 0,0.75 0,0.65 L 0,0.30 C 0,0.20 0.02,0.12 0.06,0.12 Z" />
          </clipPath>
        </defs>
      </svg>

      {/* Main Card Container with Theme bg-brand-beige (#F5F1E8) */}
      <article
        className="w-full h-full bg-brand-beige relative flex flex-col items-center justify-between text-center overflow-hidden p-3 pb-3.5 font-sans transition-all duration-300 hover:shadow-[0_12px_30px_rgba(0,0,0,0.08)] border border-[#DEAA66]/20"
        style={{ clipPath: "url(#card-outer-curve)" }}
      >
        {/* Product Image Section (Top 40% area) */}
        <div className="w-full h-[140px] flex items-center justify-center p-2 relative bg-transparent">
          <img
            alt={product.title}
            className="max-h-full max-w-full object-contain pointer-events-none filter drop-shadow-[0_6px_12px_rgba(0,0,0,0.08)] transition-transform duration-300 group-hover:scale-105"
            src={product.imageUrl}
          />
        </div>

        {/* Product Details Section */}
        <div className="w-full flex flex-col items-center flex-1 justify-center px-1">
          {/* Title: 2 lines max, 15px, dark forest green, bold */}
          <h3 className="font-bold text-[#1B3C29] text-[15px] leading-tight line-clamp-2 min-h-[40px] whitespace-pre-line flex items-center justify-center">
            {product.title}
          </h3>

          {/* Weight: 12px, mid-gray, medium weight */}
          <p className="text-[12px] text-[#8C9390] font-medium mt-1">
            {targetWeight}
          </p>

          {/* Price: 26px extra-bold main digits + 14px superscript cents & dollar symbol */}
          <div className="text-[26px] font-extrabold text-[#1B3C29] mt-2 mb-1 flex items-baseline justify-center tracking-tight">
            <span>{integerPart}.</span>
            <span className="text-[14px] font-bold align-super ml-[1px]">
              {decimalPart}$
            </span>
          </div>
        </div>

        {/* Buy Button Container (Crisp White Default & #C28E4A Golden-Amber Active State) */}
        <div
          className="w-[92%] h-[64px] mx-auto mb-2 mt-auto transition-all duration-300 ease-out flex items-center relative overflow-hidden shrink-0 shadow-xs"
          style={{ clipPath: "url(#button-dual-curve)" }}
        >
          {quantity === 0 ? (
            <button
              onClick={() => {
                const targetProduct = defaultVariant
                  ? { ...product, id: defaultVariant.id, weight: defaultVariant.weight, price: defaultVariant.price }
                  : product;
                addToCart(targetProduct, 1);
              }}
              className="w-full h-full bg-white hover:bg-[#FFFDF9] text-[#C28E4A] border border-[#C28E4A]/30 flex items-center justify-center font-normal text-3xl cursor-pointer transition-all duration-300 ease-out active:scale-95 opacity-100 scale-100 shadow-2xs"
              aria-label="Add to cart"
            >
              +
            </button>
          ) : (
            <div className="w-full h-full bg-[#C28E4A] hover:bg-[#B17E3D] text-white px-5 py-2 flex items-center justify-between font-bold text-base transition-all duration-300 ease-out opacity-100 scale-100 animate-in fade-in duration-300 shadow-sm">
              {/* Decrement (-) 32px Circular Outline Button in White */}
              <button
                onClick={() => updateQuantity(targetId, quantity - 1)}
                className="w-[32px] h-[32px] rounded-full border-2 border-white flex items-center justify-center text-white hover:bg-white/20 active:scale-90 transition-transform duration-150 cursor-pointer shrink-0"
                aria-label="Decrease quantity"
              >
                <svg
                  className="w-3.5 h-3.5"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="3"
                  strokeLinecap="round"
                >
                  <line x1="5" y1="12" x2="19" y2="12" />
                </svg>
              </button>

              {/* Quantity Number '1' in White */}
              <span className="text-[19px] font-black select-none text-white tracking-tight">
                {quantity}
              </span>

              {/* Increment (+) 32px Circular Outline Button in White */}
              <button
                onClick={() => updateQuantity(targetId, quantity + 1)}
                className="w-[32px] h-[32px] rounded-full border-2 border-white flex items-center justify-center text-white hover:bg-white/20 active:scale-90 transition-transform duration-150 cursor-pointer shrink-0"
                aria-label="Increase quantity"
              >
                <svg
                  className="w-3.5 h-3.5"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="3"
                  strokeLinecap="round"
                >
                  <line x1="12" y1="5" x2="12" y2="19" />
                  <line x1="5" y1="12" x2="19" y2="12" />
                </svg>
              </button>
            </div>
          )}
        </div>
      </article>
    </div>
  );
}
