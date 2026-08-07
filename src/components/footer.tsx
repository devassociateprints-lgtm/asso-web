"use client";

import Image from "next/image";
import Link from "next/link";
import * as amplitude from "@amplitude/unified";

import { CATEGORIES } from "@/lib/categories";

const COMPANY_LINKS = [
  { href: "/products", label: "Products" },
  { href: "/categories", label: "Categories" },
  { href: "/about", label: "About Us" },
  { href: "/contact", label: "Contact Us" },
];

const CATEGORY_COLUMN_1 = CATEGORIES.slice(0, 5);
const CATEGORY_COLUMN_2 = CATEGORIES.slice(5);

type FooterProps = {
  brandName?: string;
};

export function Footer({ brandName = "Associate Prints" }: FooterProps) {
  return (
    <footer
      id="contact"
      className="border-t border-zinc-200 bg-white text-zinc-900"
    >
      <div className="mx-auto max-w-[1200px] px-[18px] pt-9 pb-5 md:px-7 md:pt-11 md:pb-6 lg:px-6 lg:pt-14 lg:pb-6">
        <div className="grid grid-cols-1 gap-7 md:grid-cols-2 md:gap-8 lg:grid-cols-[1.3fr_1fr_1fr_1fr]">
          <div id="about">
            <div className="mb-3.5 flex items-center gap-2.5">
              <Image
                src="/logo.png"
                alt={brandName}
                width={283}
                height={284}
                className="h-14 w-auto"
              />
              <span className="text-[15.5px] font-extrabold tracking-[-0.2px]">
                {brandName}
              </span>
            </div>
            <div className="text-[13px] leading-[1.7] text-zinc-500">
              <div>4/1229-A, Rice Mill Street</div>
              <div>Samipuram Colony, Sivakasi - 626123</div>
              <div>Tamil Nadu, India</div>
            </div>
            <div className="mt-3 text-[13px] font-semibold text-zinc-700">
              +91 9486287443
            </div>
            <div className="mt-[3px] text-[13px] font-semibold text-zinc-700">
              printsassociate@gmail.com
            </div>
          </div>

          <div>
            <div className="font-heading mb-3.5 text-xs font-bold tracking-[0.5px] text-zinc-500 uppercase">
              Company
            </div>
            <div className="flex flex-col gap-[11px]">
              {COMPANY_LINKS.map((link) => (
                <Link
                  key={link.label}
                  href={link.href}
                  onClick={() =>
                    amplitude.track(`Footer Menu Clicked - ${link.label}`)
                  }
                  className="text-[13.5px] font-medium text-zinc-700"
                >
                  {link.label}
                </Link>
              ))}
            </div>
          </div>

          <div>
            <div className="font-heading mb-3.5 text-xs font-bold tracking-[0.5px] text-zinc-500 uppercase">
              Categories
            </div>
            <div className="flex flex-col gap-[11px]">
              {CATEGORY_COLUMN_1.map((c) => (
                <Link
                  key={c.slug}
                  href={`/products/${c.slug}`}
                  onClick={() =>
                    amplitude.track(`Footer Menu Clicked - ${c.name}`)
                  }
                  className="text-[13.5px] font-medium text-zinc-700"
                >
                  {c.name}
                </Link>
              ))}
            </div>
          </div>

          <div>
            <div className="font-heading mb-3.5 text-xs font-bold tracking-[0.5px] text-zinc-500 uppercase">
              More Categories
            </div>
            <div className="flex flex-col gap-[11px]">
              {CATEGORY_COLUMN_2.map((c) => (
                <Link
                  key={c.slug}
                  href={`/products/${c.slug}`}
                  onClick={() =>
                    amplitude.track(`Footer Menu Clicked - ${c.name}`)
                  }
                  className="text-[13.5px] font-medium text-zinc-700"
                >
                  {c.name}
                </Link>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-7 border-t border-zinc-200 pt-4 text-center text-xs text-zinc-500 md:mt-10">
          © 2026 {brandName}. All rights reserved.
        </div>
      </div>
    </footer>
  );
}
