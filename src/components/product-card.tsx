"use client";

import Image from "next/image";

import { SHOW_PRICES } from "@/lib/config";
import type { Product } from "@/lib/products";
import { useInView } from "@/hooks/use-in-view";

type ProductCardProps = {
  product: Product;
};

export function ProductCard({ product }: ProductCardProps) {
  const { ref, isInView } = useInView<HTMLDivElement>();

  return (
    <div className="flex flex-col overflow-hidden rounded-2xl border border-zinc-200 bg-white transition-shadow hover:shadow-lg">
      <div
        ref={ref}
        className="relative aspect-[4.25/3] w-full overflow-hidden from-zinc-100 to-zinc-200"
      >
        {isInView && (
          <Image
            src={product.imgName}
            alt={product.name}
            fill
            sizes="(min-width: 1024px) 25vw, (min-width: 640px) 33vw, 50vw"
            className="object-contain"
          />
        )}

        {product.badgeText && (
          <div className="absolute top-2.5 left-2.5 rounded-full bg-amber-500 px-2.5 py-1 text-[10px] font-bold text-white">
            {product.badgeText}
          </div>
        )}
      </div>

      <div className="flex flex-1 flex-col gap-1 px-3.5 py-3">
        <span className="text-[14px] leading-[1.3] font-bold text-zinc-900">
          {product.name}
        </span>
        {product.description && (
          <span className="text-xs text-zinc-400">{product.description}</span>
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
  );
}
