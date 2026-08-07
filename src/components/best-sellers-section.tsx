import { ProductCard } from "@/components/product-card";
import type { Product } from "@/lib/products";

type BestSellersSectionProps = {
  products: Product[];
};

export function BestSellersSection({ products }: BestSellersSectionProps) {
  if (products.length === 0) return null;

  return (
    <section className="mx-auto max-w-[1200px] px-[18px] pt-10 md:px-7 md:pt-14 lg:px-6 lg:pt-16">
      <div className="mb-1.5 flex items-center gap-2.5">
        <span className="size-2 rounded-full bg-teal-600" />
        <h2 className="text-[22px] font-extrabold tracking-[-0.4px] text-zinc-900 md:text-[28px]">
          Best Sellers
        </h2>
      </div>

      <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 md:gap-5 lg:grid-cols-5">
        {products.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </section>
  );
}
