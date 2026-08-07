"use client";

import { useRouter } from "next/navigation";
import { useMemo, useState } from "react";
import * as amplitude from "@amplitude/unified";

import { CATEGORIES } from "@/lib/categories";
import { CATEGORY_PRODUCTS } from "@/lib/categoryProducts";
import type { Product } from "@/lib/products";
import { cn } from "@/lib/utils";
import { ProductCard } from "@/components/product-card";

type ProductsExplorerProps = {
  products: Product[];
  initialCategory?: string;
};

export function ProductsExplorer({
  products,
  initialCategory = "all",
}: ProductsExplorerProps) {
  const router = useRouter();
  const [activeSlug, setActiveSlug] = useState(initialCategory);

  const handleSelectSlug = (slug: string, name: string) => {
    setActiveSlug(slug);
    amplitude.track(`Pill Clicked - ${name}`);
    router.push(slug === "all" ? "/products" : `/products/${slug}`, {
      scroll: false,
    });
  };

  const pills = useMemo(() => {
    const categoryPills = CATEGORIES.map((category) => ({
      slug: category.slug,
      name: category.name,
      count: (CATEGORY_PRODUCTS[category.slug] ?? []).length,
    }));

    const orderedCategoryPills =
      activeSlug === "all"
        ? categoryPills
        : [
            ...categoryPills.filter((pill) => pill.slug === activeSlug),
            ...categoryPills.filter((pill) => pill.slug !== activeSlug),
          ];

    return [
      { slug: "all", name: "All", count: products.length },
      ...orderedCategoryPills,
    ];
  }, [products, activeSlug]);

  const activeCategory = CATEGORIES.find((c) => c.slug === activeSlug);
  const visibleProducts =
    activeSlug === "all" ? products : (CATEGORY_PRODUCTS[activeSlug] ?? []);

  return (
    <div>
      <h1 className="mb-1.5 text-[22px] font-extrabold tracking-[-0.5px] md:text-[30px]">
        {activeCategory ? activeCategory.name : "All Products"}
      </h1>
      <p className="mb-6 max-w-[600px] text-[14.5px] text-zinc-500">
        {activeCategory
          ? `Showing ${visibleProducts.length} titles in ${activeCategory.name}.`
          : "Browse all titles, or filter to a single category."}
      </p>

      <div className="sticky top-[69px] z-30 -mx-[18px] mb-6 border-b border-zinc-100 bg-white px-[18px] py-3 md:top-[77px] md:-mx-7 md:px-7 lg:-mx-6 lg:px-6">
        <div className="flex gap-2 overflow-x-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
          {pills.map((pill) => (
            <button
              key={pill.slug}
              type="button"
              onClick={() => handleSelectSlug(pill.slug, pill.name)}
              className={cn(
                "shrink-0 cursor-pointer rounded-full border-[1.5px] px-4 py-2 text-[13px] font-bold whitespace-nowrap transition-colors",
                activeSlug === pill.slug
                  ? "border-blue-600 bg-blue-600 text-white"
                  : "border-zinc-200 bg-white text-zinc-700 hover:border-zinc-300",
              )}
            >
              {pill.name} · {pill.count}
            </button>
          ))}
        </div>
      </div>

      {visibleProducts.length > 0 ? (
        <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 md:gap-5 lg:grid-cols-4">
          {visibleProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      ) : (
        <p className="text-sm text-zinc-400">
          No products found in this category.
        </p>
      )}
    </div>
  );
}
