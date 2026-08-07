import { HeroCarousel } from "@/components/hero-carousel";
import { HERO_SLIDES } from "@/lib/hero-slides";
import { CategoriesSection } from "@/components/categories-section";
import { NewArrivalsSection } from "@/components/new-arrivals-section";
import { BestSellersSection } from "@/components/best-sellers-section";
import { NewArrivals, BestSellers } from "@/lib/categoryProducts";

export default function Home() {
  return (
    <div className="flex-1 bg-white">
      <div className="mx-auto max-w-[1200px] px-[18px] pt-6 md:px-7 lg:px-6">
        <HeroCarousel slides={HERO_SLIDES} />
      </div>
      <NewArrivalsSection products={NewArrivals} />
      <BestSellersSection products={BestSellers} />
      <CategoriesSection />
    </div>
  );
}
