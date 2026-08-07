import type { Metadata } from "next";
import Link from "next/link";
import { Clock, Mail, MapPin, Phone } from "lucide-react";

export const metadata: Metadata = {
  title: "Contact Us | Associate Prints",
  description:
    "Reach Associate Prints for bulk orders, catalog questions or agent onboarding.",
};

const BRAND_NAME = "Associate Prints";
const ADDRESS_LINES = [
  "4/1229-A, Rice Mill Street",
  "Samipuram Colony, Sivakasi - 626123",
  "Tamil Nadu, India",
];
const PHONE_DISPLAY = "+91 9486287443";
const PHONE_HREF = "tel:+919486287443";
const EMAIL = "printsassociate@gmail.com";
const MAP_EMBED_SRC =
  "https://www.google.com/maps?q=9.4535695,77.8089179&output=embed";

export default function ContactPage() {
  return (
    <div className="flex-1 bg-white">
      <section className="mx-auto max-w-[1200px] px-[18px] pt-6 pb-2 md:px-7 md:pt-[30px] lg:px-6 lg:pt-9">
        <div className="mb-2.5 flex items-center gap-2 text-[12.5px] font-semibold text-zinc-400">
          <Link href="/" className="text-zinc-400">
            Home
          </Link>
          <span>/</span>
          <span className="text-zinc-700">Contact Us</span>
        </div>
        <h1 className="mb-1.5 text-[22px] font-extrabold tracking-[-0.5px] md:text-[30px]">
          Get in touch
        </h1>
        <p className="max-w-[600px] text-[14.5px] text-zinc-500">
          Reach out for bulk orders, catalog questions or agent onboarding.
        </p>
      </section>

      <section className="mx-auto flex max-w-[1200px] flex-col gap-6 px-[18px] pt-2 pb-10 md:grid md:grid-cols-[1fr_1.2fr] md:gap-6 md:px-7 md:pb-14 lg:gap-8 lg:px-6 lg:[grid-template-rows:minmax(440px,540px)]">
        <div className="md:flex md:flex-col md:justify-center">
          <div className="mb-[18px] text-[18px] font-extrabold tracking-[-0.3px] md:text-[22px]">
            {BRAND_NAME}
          </div>

          <div className="flex items-start gap-3.5 border-b border-zinc-100 py-4">
            <div className="flex size-[38px] shrink-0 items-center justify-center rounded-[10px] bg-blue-50 text-blue-600">
              <MapPin size={18} />
            </div>
            <div>
              <div className="mb-1 text-xs font-bold tracking-[0.4px] text-zinc-400 uppercase">
                Address
              </div>
              <div className="text-[14.5px] leading-[1.65] font-medium text-zinc-900">
                {ADDRESS_LINES.map((line) => (
                  <div key={line}>{line}</div>
                ))}
              </div>
            </div>
          </div>

          <div className="flex items-start gap-3.5 border-b border-zinc-100 py-4">
            <div className="flex size-[38px] shrink-0 items-center justify-center rounded-[10px] bg-teal-50 text-teal-600">
              <Phone size={18} />
            </div>
            <div>
              <div className="mb-1 text-xs font-bold tracking-[0.4px] text-zinc-400 uppercase">
                Phone
              </div>
              <a
                href={PHONE_HREF}
                className="text-[14.5px] font-semibold text-zinc-900"
              >
                {PHONE_DISPLAY}
              </a>
            </div>
          </div>

          <div className="flex items-start gap-3.5 border-b border-zinc-100 py-4">
            <div className="flex size-[38px] shrink-0 items-center justify-center rounded-[10px] bg-amber-50 text-amber-600">
              <Mail size={18} />
            </div>
            <div>
              <div className="mb-1 text-xs font-bold tracking-[0.4px] text-zinc-400 uppercase">
                Email
              </div>
              <a
                href={`mailto:${EMAIL}`}
                className="text-[14.5px] font-semibold text-zinc-900"
              >
                {EMAIL}
              </a>
            </div>
          </div>

          <div className="flex items-start gap-3.5 py-4">
            <div className="flex size-[38px] shrink-0 items-center justify-center rounded-[10px] bg-blue-50 text-blue-600">
              <Clock size={18} />
            </div>
            <div>
              <div className="mb-1 text-xs font-bold tracking-[0.4px] text-zinc-400 uppercase">
                Hours
              </div>
              <div className="text-[14.5px] font-medium text-zinc-900">
                Mon – Sat, 9:30 AM – 6:30 PM
              </div>
            </div>
          </div>
        </div>

        <div className="relative aspect-[4/3] w-full overflow-hidden rounded-[14px] border border-zinc-200 md:aspect-auto md:h-full">
          <iframe
            title="Map location"
            src={MAP_EMBED_SRC}
            className="block h-full w-full border-0"
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          />
        </div>
      </section>
    </div>
  );
}
