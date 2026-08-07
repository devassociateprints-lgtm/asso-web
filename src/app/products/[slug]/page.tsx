import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";

import { CATEGORIES } from "@/lib/categories";
import { PRODUCTS } from "@/lib/products";
import { ProductsExplorer } from "@/components/products-explorer";

type CategoryPageProps = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return CATEGORIES.map((category) => ({ slug: category.slug }));
}

export async function generateMetadata({
  params,
}: CategoryPageProps): Promise<Metadata> {
  const { slug } = await params;
  const category = CATEGORIES.find((c) => c.slug === slug);
  if (!category) return {};

  return {
    title: `${category.name} | Associate Prints`,
    description: `Browse ${category.name} titles from Associate Prints.`,
  };
}

export default async function CategoryProductsPage({
  params,
}: CategoryPageProps) {
  const { slug } = await params;
  const category = CATEGORIES.find((c) => c.slug === slug);
  if (!category) notFound();

  return (
    <div className="flex-1 bg-white">
      <section className="mx-auto max-w-[1200px] px-[18px] py-10 md:px-7 lg:px-6">
        <div className="mb-2.5 flex items-center gap-2 text-[12.5px] font-semibold text-zinc-400">
          <Link href="/" className="text-zinc-400">
            Home
          </Link>
          <span>/</span>
          <Link href="/products" className="text-zinc-400">
            Products
          </Link>
          <span>/</span>
          <span className="text-zinc-700">{category.name}</span>
        </div>

        <ProductsExplorer products={PRODUCTS} initialCategory={category.slug} />
      </section>
    </div>
  );
}
