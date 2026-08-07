import Image from "next/image";

import { SHOW_PRICES } from "@/lib/config";
import type { Product } from "@/lib/products";

type NewArrivalsSectionProps = {
  products: Product[];
};

export function NewArrivalsSection({ products }: NewArrivalsSectionProps) {
  if (products.length === 0) return null;

  return (
    <section className="mx-auto max-w-[1200px] px-[18px] pt-10 md:px-7 md:pt-14 lg:px-6 lg:pt-16">
      <div className="mb-1.5 flex items-center gap-2.5">
        <span className="size-2 rounded-full bg-amber-600" />
        <h2 className="text-[22px] font-extrabold tracking-[-0.4px] text-zinc-900 md:text-[28px]">
          New Arrivals
        </h2>
      </div>

      <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 md:gap-5 lg:grid-cols-5">
        {products.map((product) => (
          <div
            key={product.id}
            className="flex flex-col overflow-hidden rounded-2xl border border-zinc-200 bg-white transition-shadow hover:shadow-lg"
          >
            <div className="relative aspect-[4.25/3] w-full overflow-hidden">
              <Image
                src={product.imgName}
                alt={product.name}
                fill
                sizes="(min-width: 1024px) 25vw, (min-width: 640px) 33vw, 50vw"
                className="object-contain"
              />

              <div className="absolute top-2.5 left-2.5 rounded-full bg-amber-600 px-2.5 py-1 text-[10px] font-bold text-white">
                New
              </div>
            </div>

            <div className="flex flex-1 flex-col gap-1 px-3.5 py-3">
              <span className="text-[14px] leading-[1.3] font-bold text-zinc-900">
                {product.name}
              </span>
              {product.description && (
                <span className="text-xs text-zinc-400">
                  {product.description}
                </span>
              )}

              {SHOW_PRICES && (
                <div className="mt-1 flex flex-wrap items-baseline gap-x-1.5 gap-y-0.5">
                  <span className="text-[15px] font-extrabold text-zinc-900">
                    ₹{product.price}
                  </span>
                  {product.question && product.questionPrice > 0 && (
                    <span className="text-[11px] font-medium text-zinc-400">
                      + ₹{product.questionPrice} with Q. Papers
                    </span>
                  )}
                </div>
              )}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
