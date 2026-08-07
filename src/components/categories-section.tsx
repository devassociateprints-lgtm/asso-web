import { CATEGORIES } from "@/lib/categories";
import { CategoryCard } from "@/components/category-card";

export function CategoriesSection() {
  return (
    <section className="mx-auto max-w-[1200px] px-[18px] pt-10 pb-10 md:px-7 md:pt-14 md:pb-14 lg:px-6 lg:pt-16 lg:pb-16">
      <h2 className="mb-1.5 text-[22px] font-extrabold tracking-[-0.5px] text-zinc-900 md:text-[28px]">
        Shop by Category
      </h2>
      <p className="mb-8 max-w-[600px] text-[14.5px] text-zinc-500">
        Browse our full range of school textbooks, writing books and term sets
        by subject.
      </p>
      <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 md:gap-5">
        {CATEGORIES.map((category) => (
          <CategoryCard key={category.slug} category={category} />
        ))}
      </div>
    </section>
  );
}
