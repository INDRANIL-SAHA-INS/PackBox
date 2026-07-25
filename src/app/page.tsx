import MainHeader from "@/components/layout/MainHeader";
import HeroBanner from "@/components/hero/HeroBanner";
import CategoryGrid from "@/components/categories/CategoryGrid";
import SectionHeader from "@/components/ui/SectionHeader";
import YouMightNeed from "@/components/home/YouMightNeed";
import SourcingOrigins from "@/components/home/SourcingOrigins";
import HarvestSpotlight from "@/components/home/HarvestSpotlight";
import HarvestDeals from "@/components/home/HarvestDeals";
import BestSellers from "@/components/home/BestSellers";
import TopSellers from "@/components/home/TopSellers";
import StorePerks from "@/components/home/StorePerks";
import JustForYou from "@/components/home/JustForYou";
import BrandValues from "@/components/home/BrandValues";
import Footer from "@/components/layout/Footer";
export default function Home() {
  return (
    <div className="relative min-h-screen w-full bg-[#E8DCCB] bg-[url('/images/background/parent_body_background.png')] bg-cover bg-fixed bg-center bg-no-repeat">
      <div className="max-w-[1536px] mx-auto px-4 md:px-8 pt-4 space-y-6">
        <MainHeader />
        <main className="space-y-12">
          <HeroBanner />
          <CategoryGrid />
          
          <div className="space-y-6">
            <SectionHeader title="You might need" />
            <YouMightNeed />
          </div>

          <SourcingOrigins />
          <HarvestSpotlight />
          <HarvestDeals />
          <BestSellers />
          <TopSellers />
          <StorePerks />
          <JustForYou />
          <BrandValues />
        </main>
        <Footer />
      </div>
    </div>
  );
}



