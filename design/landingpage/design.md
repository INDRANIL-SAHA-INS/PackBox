# 🍃 Nature's Pantry / Pack Box — Complete 14-Section UI & Animation Specification

This document provides a comprehensive technical breakdown of all **14 Landing Page Sections** and **3 Core Pages** observed in the application design reference (`original-c81c56245856e105c75424cf9a958366.mp4`).

---

## 📌 Page Architecture Overview

1. **Main Header (`MainHeader`)**
2. **Hero Banner Section (`HeroBanner`)**
3. **Category Navigation Grid (`CategoryGrid`)**
4. **"You Might Need" Recommendations Grid (`ProductGrid`)**
5. **Featured Stores Section (`FeaturedStores`)**
6. **Spotlight Product Deal & Gallery Modal (`ProductSpotlight`)**
7. **Discount & Promotional Cards Grid (`DiscountGrid`)**
8. **"Weekly Best Selling Items" Filtered Tabs (`WeeklyBestSellers`)**
9. **Mobile App Download Banner (`AppDownloadBanner`)**
10. **"Most Selling Products" Grid (`MostSellingProducts`)**
11. **Perks & Value Proposition Cards (`PerksGrid`)**
12. **"Just For You" Recommendations (`JustForYouGrid`)**
13. **Brand Value & Services Grid (`BrandServicesGrid`)**
14. **Site Footer (`Footer`)**

---

## 1. Main Header (`MainHeader`)

### 📋 Contents & What It Shows
- **Left**: Mobile Menu Trigger (3-bar hamburger icon), Brand Logo (`Pack Box` / `Gromuse` with sprout-cart line icon), and Capsule Search Bar.
- **Center / Right**: Navigation Tabs (`Blogs`, `Contact`, `Team`), Cart Icon with notification badge counter, and User Profile Avatar.

### 🎨 Design & Layout Specs
- **Container**: Floating card layout (`bg-[#B5672E] rounded-2xl px-6 py-3.5 shadow-md max-w-[1536px] mx-auto`).
- **Search Capsule**: Rounded pill search input (`rounded-full bg-white text-sm max-w-md px-5 py-2`).
- **Typography**: Single-line brand logo in Google Font **Outfit** (`text-2xl font-medium text-white`).

### ⚡ Animations & Micro-Interactions
- **Sticky Header Transition**: Shrinks slightly on scroll down (`padding: 12px -> 8px`) with subtle backdrop blur.
- **Cart Badge Counter Pulse**: When an item is added to the cart, the badge counter triggers a GSAP pulse animation (`scale(1.3) -> scale(1.0)` with a quick bounce).
- **Search Bar Focus Effect**: Expanding outline ring (`ring-2 ring-[#964B00]`) on click/focus.

---

## 2. Hero Banner Section (`HeroBanner`)

### 📋 Contents & What It Shows
- Asymmetrical curved organic hero container with ocher-gold background gradient.
- Display Headline: *"Taste the Heritage, Feel the Harmony"*
- Subheading: *"Discover curated dry fruits, aromatic spices, pure oils, and traditional pickles. Directly from the source."*
- Call-to-Action Button: *"Shop Now"* with 135° metallic golden sheen.
- Right Graphic: Transparent PNG composition of rustic wooden table, pickle jars, oil bottles, and dried fruits.

### 🎨 Design & Layout Specs
- **Dimensions**: `max-w-[1536px]`, `min-h-[500px]`, `padding-left: 64px`.
- **Asymmetrical Bottom Curve**: Custom SVG `clip-path` (`clipPathUnits="objectBoundingBox"`) mapping `borderBottomRightRadius: "120px 80px"`.
- **Primary Color**: Warm golden amber gradient (`from-[#DEAA66] via-[#D4943E] to-[#C27E2B]`).
- **CTA Button**: Metallic 135° gradient (`linear-gradient(135deg, #7A3E1D 0%, #964B00 45%, #B86B28 72%, #68300E 100%)`) with top inner specular highlight line.

### ⚡ Animations & Micro-Interactions
- **GSAP Entrance Timeline**: Staggered slide-up and fade-in (`translateY(35px) -> 0`, `opacity: 0 -> 1`) across Heading, Paragraph, and Button upon page load.
- **Continuous Floating Idle Motion**: The hero product composition continuously floats in a sine wave idle loop (`translateY(-16px)`, `rotation: 0.5deg`, `duration: 3s`, `yoyo: true, repeat: -1`).
- **Button Hover State**: Smooth scale up (`scale(1.02)`) and brightness boost on mouse hover.

---

## 3. Category Navigation Grid (`CategoryGrid`)

### 📋 Contents & What It Shows
- 5 Category Cards: **Spices**, **Nuts & Seeds**, **Oils**, **Pickles**, **Fragrances**.
- 1 Action Card: **"See all"** leading to the `/categories` page.
- Hand-drawn vintage watercolor transparent illustrations on each card.
- SEO-optimized subtext descriptions (*"Handpicked Whole Spices"*, *"Cold-Pressed & Pure"*, etc.).

### 🎨 Design & Layout Specs
- **Grid Layout**: 6-column grid (`grid-cols-2 md:grid-cols-6 gap-4`).
- **Card Styling**: Rounded cream cards (`bg-[#F5F1E8] rounded-2xl h-32 p-4 md:p-5 relative overflow-hidden`).
- **Illustration Placement**: Positioned at bottom right (`w-28 h-28 md:w-32 md:h-32 -right-2 -bottom-2 object-contain`).

### ⚡ Animations & Micro-Interactions
- **Card Lift on Hover**: Translates upward by `-4px` (`translate-y-[-4px]`) with soft shadow expansion.
- **Illustration Zoom**: Category illustration scales up by 10% (`scale-110`) on hover inside `overflow-hidden` bounds.
- **"See All" Arrow Shift**: The arrow icon inside the "See all" card shifts right by 4px (`translate-x-1`) on hover.

---

## 4. "You Might Need" Grid (`ProductGrid`)

### 📋 Contents & What It Shows
- Section Header: *"You might need"* with *"See more →"* action link.
- 10 Product Cards (2 rows of 5 columns): Saffron, Pistachios, Walnut Oil, Mango Pickle, Rose Fragrance, Mixed Seeds, Shilajit, Smoked Garlic, Apricots, Mustard Seed.
- Product image, title, weight/volume tag, formatted price, and "Add to Cart" button.

### 🎨 Design & Layout Specs
- **Grid Structure**: 5-column layout (`grid-cols-2 md:grid-cols-5 gap-6`).
- **Card Styling**: Soft beige background (`bg-[#F5F1E8] rounded-2xl p-4 flex flex-col text-center shadow-sm`).
- **CTA Styling**: Burnt terracotta brown full-width button (`bg-[#7A3E1D] text-white rounded-xl py-2.5 font-semibold`).

### ⚡ Animations & Micro-Interactions
- **Add to Cart Morph Counter**: Clicking "Add to Cart" morphs the single button into an expanded pill counter control (`−  1  +`).
- **Quantity Increment/Decrement**: Clicking `+` or `−` updates the live quantity and triggers the header cart badge pulse.
- **Product Card Hover**: Subtle drop shadow elevation (`shadow-md`) on hover.

---

## 5. Featured Stores Section (`FeaturedStores`)

### 📋 Contents & What It Shows
- Section Header: *"Featured store"* + *"Visit all stores →"*.
- 3 Store Cards: **Crush grocery**, **Delivery market**, **Quality product**.
- Store logo badge, brand colors, and delivery speed badge (*"⚡ Delivery in 12 minute"*).

### 🎨 Design & Layout Specs
- **Grid Layout**: 3-column card grid (`grid-cols-1 md:grid-cols-3 gap-6`).
- **Store Cards**: Rounded gradient cards (Bright Red/Orange for Crush, Vivid Blue for Delivery Market, Teal Green for Quality Product).

### ⚡ Animations & Micro-Interactions
- **Store Card Hover Lift**: Cards lift upward on hover with outer glow shadow.
- **Badge Pulse**: Delivery speed icon (`⚡`) pulses gently to highlight 12-minute delivery speed.

---

## 6. Product Spotlight / Deal Modal (`ProductSpotlight`)

### 📋 Contents & What It Shows
- Featured product spotlight (e.g., *Bob's Red Mill Whole Wheat Flour*).
- Discount Badge: *"70% DISCOUNT"*.
- Image Carousel: 4 thumbnail switcher items.
- Live Countdown Timer: Hours : Minutes : Seconds (`270 : 13 : 10 : 32`).
- Purchase Controls: Price (`$429.125`), Star Rating (`4.5`), *"Add to bucket"*, *"Buy with Tamara"*, and *"Add to Wishlist"*.

### 🎨 Design & Layout Specs
- **Card Container**: Large rounded cream card (`bg-[#F5F1E8] rounded-3xl p-8 flex shadow-lg`).
- **Timer Badge**: Pink highlight pill with live digital font.

### ⚡ Animations & Micro-Interactions
- **Image Switcher Fade**: Clicking a thumbnail cross-fades the main product display image smoothly.
- **Live Countdown**: Clock timer ticks down every second.
- **Active Thumbnail Indicator**: Ring border highlights the active thumbnail.

---

## 7. Discount & Promotional Cards Grid (`DiscountGrid`)

### 📋 Contents & What It Shows
- 4 Offer Cards:
  - *"Save $29"* (Enjoy Discount all types of Grocery & Frozen item)
  - *"Discount 30%"*
  - *"Up to 50%"*
  - *"Free SHIP"*
- High-resolution product graphics (flour bags, organic peanut butter jars, cereal boxes, corn).

### 🎨 Design & Layout Specs
- **Grid**: 4-column responsive grid (`grid-cols-1 md:grid-cols-4 gap-6`).
- **Card Backgrounds**: Light pastel color fills (Pink, Warm Peach, Sky Blue, Lavender).

### ⚡ Animations & Micro-Interactions
- **Parallax Tilt on Hover**: Subtle 3D tilt effect on mouse hover.
- **Graphic Scale**: Product graphics enlarge slightly on card hover.

---

## 8. "Weekly Best Selling Items" Filtered Tabs (`WeeklyBestSellers`)

### 📋 Contents & What It Shows
- Section Header: *"Weekly best selling items"* + *"See more →"*.
- Category Filter Tabs: `Frozen food`, `Vegetables`, `Snacks`, `Chicken`, `Meat & Ball`, `Dairy & Milk`, `Chocolate`, `Fruits`.
- Dynamic 5-column product grid updating according to selected tab.

### 🎨 Design & Layout Specs
- **Filter Bar**: Scrollable horizontal tab bar with active green/terracotta pill highlighting.

### ⚡ Animations & Micro-Interactions
- **Filter Content Cross-Fade**: Switching tabs triggers an instant GSAP fade-out & stagger fade-in transition (`opacity: 0 -> 1`, `scale: 0.98 -> 1`) for filtered products.
- **Tab Slide Indicator**: Smooth underline/pill background slider beneath active tab.

---

## 9. Mobile App Download Banner (`AppDownloadBanner`)

### 📋 Contents & What It Shows
- Heading: *"Stay Home and Get All Your Essentials From Our Market!"*
- Download Badges: Google Play & Apple App Store buttons.
- Graphic Illustration: Delivery driver in uniform holding grocery basket.

### 🎨 Design & Layout Specs
- **Container**: Deep rich purple/plum rounded banner (`bg-[#4A154B] rounded-3xl p-12 relative overflow-hidden`).
- **Text Styling**: Large bold white title with clean description.

### ⚡ Animations & Micro-Interactions
- **Driver Illustration Float**: Delivery driver illustration sways gently side-to-side.
- **App Store Button Hover**: Buttons scale up (`scale-105`) with hover glow.

---

## 10. "Most Selling Products" Grid (`MostSellingProducts`)

### 📋 Contents & What It Shows
- Section Header: *"Most selling products"* + *"See more →"*.
- 5 Top-Selling Product Cards (Cabbage, Plant Hunter, Carrots, Cucumbers, Chicken Penne).

### 🎨 Design & Layout Specs
- **Layout**: 5-column product card grid.
- **Card Background**: Clean cream background (`#F5F1E8`).

### ⚡ Animations & Micro-Interactions
- **Add to Cart Morph**: Integrated `+` to quantity counter morph animation.
- **Scroll Reveal**: Grid items slide up in sequence as section scrolls into view.

---

## 11. Perks & Value Proposition Cards (`PerksGrid`)

### 📋 Contents & What It Shows
- 2 Express Delivery & Membership Cards:
  1. *"Free Delivery - Get up to 50% off Delivery by 12:15pm Fast and free"*
  2. *"Membership Card - You can enjoy a 5% discount using our health card"*
- Graphic Icons: Gift box, clock, health card illustration.

### 🎨 Design & Layout Specs
- **Grid Layout**: 2-column wide card layout (`grid-cols-1 md:grid-cols-2 gap-6`).
- **Colors**: Rich ocean blue and warm golden mustard card fills.

### ⚡ Animations & Micro-Interactions
- **Hover Shine Effect**: Light sheen sweeps across the card surface on mouse hover.

---

## 12. "Just For You" Recommendations (`JustForYouGrid`)

### 📋 Contents & What It Shows
- Section Header: *"Just for you"* + *"See more →"*.
- 5 Personalized Product Cards (Chicken penne, Onion rings, Pizza, Popcorn chicken, Royal mix).

### 🎨 Design & Layout Specs
- **Grid**: 5-column product grid.

### ⚡ Animations & Micro-Interactions
- **Stagger Reveal**: Product cards stagger in from bottom upon entering viewport.

---

## 13. Brand Value & Services Grid (`BrandServicesGrid`)

### 📋 Contents & What It Shows
- Headline: *"We always provide you the best in town"*
- Subtitle: *"Since 2007 we have been delivering excellence in product development, support & updates for frictionless shopping experiences."*
- 4 Service Cards: **Gift Vouchers**, **Present a Gift Card**, **Pay Tabby Invoice**, **Order and Collect**.

### 🎨 Design & Layout Specs
- **Container**: Vibrant lime green backdrop (`bg-[#A3E635] rounded-3xl p-12`).
- **Service Cards**: Dark green outline cards with minimal line art icons.

### ⚡ Animations & Micro-Interactions
- **Card Hover Scale**: Service cards pop out slightly (`scale-103`) with dark shadow drop.

---

## 14. Site Footer (`Footer`)

### 📋 Contents & What It Shows
- **Brand Info**: Logo (`Pack Box`), mission statement, accepted payment methods (Visa, Mastercard, Klarna, Apple Pay).
- **Navigation Columns**: Department, About Us, Services, Help.
- **Bottom Bar**: Copyright line, Terms of Use, Privacy Policy.

### 🎨 Design & Layout Specs
- **Layout**: 5-column footer grid (`bg-transparent text-gray-800 border-t border-gray-300/60 pt-16 pb-8`).

### ⚡ Animations & Micro-Interactions
- **Link Underline Hover**: Footer links animate an underline from left to right on hover (`width: 0% -> 100%`).

---

## 🚀 Navigation & Page Routing Summary

- **Home Page (`/`)**: Contains Sections 1 through 14.
- **All Categories Page (`/categories`)**: Triggered by clicking **"See all"** on Category Navigation Grid (Section 3). Includes category filter dropdowns, subcategory sidebar, and complete product catalog.
- **Product Detail Drawer/Modal (`/product/[id]`)**: Triggered by clicking any product card.
