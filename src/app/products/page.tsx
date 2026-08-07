import type { Metadata } from "next";
import Link from "next/link";

import { PRODUCTS } from "@/lib/products";
import { ProductsExplorer } from "@/components/products-explorer";

export const metadata: Metadata = {
  title: "Products | Associate Prints",
  description:
    "Browse all products from Associate Prints, filterable by category.",
};

export default function ProductsPage() {
  return (
    <div className="flex-1 bg-white">
      <section className="mx-auto max-w-[1200px] px-[18px] py-10 md:px-7 lg:px-6">
        <div className="mb-2.5 flex items-center gap-2 text-[12.5px] font-semibold text-zinc-400">
          <Link href="/" className="text-zinc-400">
            Home
          </Link>
          <span>/</span>
          <span className="text-zinc-700">Products</span>
        </div>

        <ProductsExplorer products={PRODUCTS} />
      </section>
    </div>
  );
}
