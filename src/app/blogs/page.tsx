import React from "react";
import MainHeader from "@/components/layout/MainHeader";
import Footer from "@/components/layout/Footer";
import Link from "next/link";

export default function BlogsPage() {
  return (
    <div className="relative min-h-screen w-full bg-[#E8DCCB] bg-[url('/images/background/parent_body_background.png')] bg-cover bg-fixed bg-center bg-no-repeat">
      <div className="max-w-[1536px] mx-auto px-4 md:px-8 pt-4 space-y-6">
        <MainHeader />
        <main className="bg-[#F5F1E8] rounded-3xl p-12 shadow-md border border-[#DEAA66]/20 min-h-[500px] flex flex-col justify-center items-center text-center">
          <h1 className="text-4xl font-playfair font-bold text-gray-800">Our Organic Blogs</h1>
          <p className="text-gray-600 mt-4 max-w-md">
            Stories of soil, spices, and legacy. Learn about traditional preparation methods and the health benefits of organic products.
          </p>
          <div className="mt-8 text-xs text-gray-400 font-bold uppercase tracking-widest border border-dashed border-gray-300 rounded-2xl px-6 py-10">
            📰 Articles & Recipe Guides coming soon!
          </div>
          <Link
            href="/"
            className="mt-8 inline-block bg-[#7A3E1D] text-white px-6 py-2.5 rounded-xl font-semibold hover:bg-[#68300E] transition-all"
          >
            Back to Home
          </Link>
        </main>
        <Footer />
      </div>
    </div>
  );
}
