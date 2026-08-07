import type { Metadata } from "next";
import Link from "next/link";

import { CATEGORIES } from "@/lib/categories";
import { CategoryCard } from "@/components/category-card";

export const metadata: Metadata = {
  title: "Categories | Associate Prints",
  description: "Browse all product categories from Associate Prints.",
};

export default function CategoriesPage() {
  return (
    <div className="flex-1 bg-white">
      <section className="mx-auto max-w-[1200px] px-[18px] py-10 md:px-7 lg:px-6">
        <div className="mb-2.5 flex items-center gap-2 text-[12.5px] font-semibold text-zinc-400">
          <Link href="/" className="text-zinc-400">
            Home
          </Link>
          <span>/</span>
          <span className="text-zinc-700">Categories</span>
        </div>

        <h1 className="mb-1.5 text-[22px] font-extrabold tracking-[-0.5px] md:text-[30px]">
          All Categories
        </h1>
        <p className="mb-8 max-w-[600px] text-[14.5px] text-zinc-500">
          Browse every subject we stock, with question papers available on
          select titles.
        </p>

        <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 md:gap-5">
          {CATEGORIES.map((category) => (
            <CategoryCard key={category.slug} category={category} />
          ))}
        </div>
      </section>
    </div>
  );
}
