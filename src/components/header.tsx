"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Roboto_Condensed } from "next/font/google";
import { Menu, X } from "lucide-react";
import * as amplitude from "@amplitude/unified";

import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

const robotoCondensed = Roboto_Condensed({
  subsets: ["latin"],
  weight: ["700"],
  style: ["italic"],
});

const NAV_LINKS = [
  { href: "/products", label: "Products" },
  { href: "/categories", label: "Categories" },
  { href: "/about", label: "About Us" },
  { href: "/contact", label: "Contact Us" },
];

type HeaderProps = {
  brandName?: string;
};

export function Header({ brandName = "Associate Prints" }: HeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const pathname = usePathname();

  return (
    <header className="sticky top-0 z-40 border-b border-zinc-200 bg-white">
      <div className="mx-auto flex max-w-[1200px] items-center justify-between gap-3 px-4 py-3 md:px-6 md:py-3.5">
        <Link
          href="/"
          onClick={() => amplitude.track("Header Logo Clicked")}
          className="flex shrink-0 items-center gap-2.5"
        >
          <Image
            src="/logo.png"
            alt={brandName}
            width={283}
            height={284}
            priority
            className="h-11 w-auto md:h-12"
          />
          <span
            className={cn(
              robotoCondensed.className,
              "whitespace-nowrap text-3xl italic tracking-[-0.2px] text-zinc-900",
            )}
          >
            {brandName}
          </span>
        </Link>

        <nav className="hidden items-center gap-7 lg:flex">
          {NAV_LINKS.map((link) => {
            const active =
              pathname === link.href || pathname.startsWith(`${link.href}/`);
            return (
              <Link
                key={link.href}
                href={link.href}
                onClick={() =>
                  amplitude.track(`Header Menu Clicked - ${link.label}`)
                }
                className={cn(
                  "text-[14.5px]",
                  active
                    ? "font-bold text-blue-600"
                    : "font-semibold text-zinc-700",
                )}
              >
                {link.label}
              </Link>
            );
          })}
        </nav>

        <Button
          variant="outline"
          size="icon"
          aria-label="Menu"
          className="size-[38px] rounded-[10px] lg:hidden"
          onClick={() => setMobileMenuOpen((open) => !open)}
        >
          {mobileMenuOpen ? <X /> : <Menu />}
        </Button>
      </div>

      {mobileMenuOpen && (
        <nav className="flex flex-col gap-0.5 border-t border-zinc-100 px-5 pt-1.5 pb-4 lg:hidden">
          {NAV_LINKS.map((link) => {
            const active =
              pathname === link.href || pathname.startsWith(`${link.href}/`);
            return (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => {
                  amplitude.track(`Header Menu Clicked - ${link.label}`);
                  setMobileMenuOpen(false);
                }}
                className={cn(
                  "border-b border-zinc-100 px-1 py-3 text-[15px]",
                  active
                    ? "font-bold text-blue-600"
                    : "font-semibold text-zinc-700",
                )}
              >
                {link.label}
              </Link>
            );
          })}
        </nav>
      )}
    </header>
  );
}
