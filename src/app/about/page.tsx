import type { Metadata } from "next";
import { Building2 } from "lucide-react";

export const metadata: Metadata = {
  title: "About Us | Associate Prints",
  description:
    "Associate Prints supplies school textbooks, writing books and term sets to schools across Tamil Nadu.",
};

export default function AboutPage() {
  return (
    <div className="flex-1 bg-white">
      <section className="mx-auto grid max-w-[1200px] grid-cols-1 gap-8 px-[18px] py-10 md:grid-cols-2 md:items-center md:gap-12 md:px-7 md:py-16 lg:px-6">
        <div className="flex aspect-[4/3] w-full items-center justify-center rounded-2xl border border-dashed border-zinc-300 bg-zinc-50 text-zinc-400">
          <div className="flex flex-col items-center gap-2">
            <Building2 size={32} />
            <span className="text-sm font-medium">
              Team or store photo placeholder
            </span>
          </div>
        </div>

        <div>
          <div className="mb-3.5 size-2 rounded-full bg-amber-600" />
          <h1 className="mb-4 text-2xl font-extrabold tracking-[-0.5px] text-zinc-900 md:text-[38px]">
            About Associate Prints
          </h1>
          <p className="text-[15px] leading-[1.75] text-zinc-700">
            Associate Prints supplies school textbooks, writing books and term
            sets to schools across Tamil Nadu.
          </p>
          <p className="mt-3.5 text-[15px] leading-[1.75] text-zinc-500">
            This page is a placeholder — share your company history, mission and
            any stats you would like featured here, and this content will be
            updated to match.
          </p>
        </div>
      </section>
    </div>
  );
}
