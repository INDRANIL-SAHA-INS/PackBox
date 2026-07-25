import type { Metadata } from "next";
import { Playfair_Display, Inter, Outfit } from "next/font/google";
import "./globals.css";
import { CartProvider } from "@/context/CartContext";

const playfair = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
  weight: ["700"],
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

const outfit = Outfit({
  variable: "--font-outfit",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

export const metadata: Metadata = {
  title: "Pack Box | Taste the Heritage",
  description:
    "Discover curated dry fruits, aromatic spices, pure oils, fragrances, and traditional pickles. Directly from the source.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${playfair.variable} ${inter.variable} ${outfit.variable}`}
    >
      <body className="min-h-screen w-full pb-12 antialiased font-outfit bg-[#E8DCCB] bg-[url('/images/background/parent_body_background.png')] bg-cover bg-fixed bg-center bg-no-repeat">
        <CartProvider>
          {children}
        </CartProvider>
      </body>
    </html>
  );
}
