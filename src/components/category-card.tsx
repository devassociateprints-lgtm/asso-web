"use client";

import Image from "next/image";
import Link from "next/link";
import * as amplitude from "@amplitude/unified";

import type { Category } from "@/lib/categories";
import { CATEGORY_PRODUCTS } from "@/lib/categoryProducts";
import { useInView } from "@/hooks/use-in-view";

type CategoryCardProps = {
  category: Category;
  sizes?: string;
};

export function CategoryCard({
  category,
  sizes = "(min-width: 640px) 33vw, 50vw",
}: CategoryCardProps) {
  const categoryProducts = CATEGORY_PRODUCTS[category.slug] ?? [];
  const { ref, isInView } = useInView<HTMLDivElement>();

  return (
    <Link
      href={`/products/${category.slug}`}
      onClick={() => amplitude.track(`Category Clicked - ${category.name}`)}
      className="flex flex-col overflow-hidden rounded-2xl border border-zinc-200 bg-white transition-shadow hover:shadow-lg"
    >
      <div ref={ref} className="relative aspect-[4.25/3] w-full">
        {isInView && (
          <Image
            src={category.image}
            alt={category.name}
            fill
            sizes={sizes}
            className="object-cover"
          />
        )}
      </div>

      <div className="p-3">
        <div className="text-[14px] leading-[1.25] font-bold text-zinc-900">
          {category.name}
        </div>
        {categoryProducts.length > 0 && (
          <div className="mt-0.5 text-[11.5px] font-medium text-zinc-500">
            {categoryProducts.length} title
            {categoryProducts.length === 1 ? "" : "s"}
          </div>
        )}
      </div>
    </Link>
  );
}
