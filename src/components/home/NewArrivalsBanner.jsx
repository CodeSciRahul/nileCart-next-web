"use client";

import Link from "next/link";
import OptimizedImage from "@/components/ui/OptimizedImage";
import { ImagePlus } from "lucide-react";
import { CURRENCY_CONFIG } from "@/lib/currency";

export default function NewArrivalsBanner({ section = null }) {
  if (section && section.isActive === false) return null;

  const eyebrow = section?.subtitle || "NEW ARRIVALS (Set in Dashboard)";
  const rawTitle = section?.title || `FROM ${CURRENCY_CONFIG.currencySymbol} 390 (Set in Dashboard)`;
  const title = rawTitle.replace(/₹\s*/g, `${CURRENCY_CONFIG.currencySymbol} `);
  const ctaText = section?.ctaText || "SHOP NOW";
  const href = section?.ctaLink || "/shop/all";
  const imageSrc =
    (typeof section?.image === "string" ? section.image.trim() : section?.image?.url?.trim()) ||
    null;

  return (
    <section className="w-full py-2 md:py-3 bg-white">
      <div className="w-full">
        <Link
          href={href}
          className="relative block w-full aspect-[1376/768] overflow-hidden group cursor-pointer bg-neutral-100"
        >
          {imageSrc ? (
            <OptimizedImage
              src={imageSrc}
              alt={`${eyebrow} - ${title}`}
              fill
              sizes="100vw"
              className="w-full h-full object-cover object-center select-none transition-transform duration-500 group-hover:scale-[1.006]"
            />
          ) : (
            <div className="w-full h-full flex items-center justify-start sm:justify-center px-6 sm:px-12 bg-gradient-to-r from-neutral-200 via-neutral-100 to-neutral-200 select-none">
              <div className="flex flex-col items-start sm:items-center text-left sm:text-center text-neutral-500 max-w-sm">
                <div className="w-12 h-12 rounded-xl bg-white shadow-xs flex items-center justify-center mb-2">
                  <ImagePlus className="w-6 h-6 text-neutral-400 stroke-[1.5]" />
                </div>
                <p className="text-xs font-bold uppercase tracking-wider text-neutral-700">
                  New Arrivals Banner Image Not Set
                </p>
                <p className="text-[11px] text-neutral-400 mt-0.5">
                  Upload banner image in Dashboard &rarr; Home Sections
                </p>
              </div>
            </div>
          )}

          {/* Right-Side Content Lockup */}
          <div className="absolute inset-y-0 right-0 w-[55%] sm:w-[50%] flex flex-col items-start justify-center px-4 sm:px-10 lg:px-16 pointer-events-none">
            <span className="text-[10px] sm:text-sm md:text-base font-bold uppercase tracking-[0.22em] text-neutral-800 drop-shadow-sm">
              {eyebrow}
            </span>
            <span className="mt-0.5 sm:mt-1 font-serif text-lg sm:text-3xl md:text-4xl lg:text-5xl leading-none text-neutral-900 drop-shadow-sm">
              {(title.includes(CURRENCY_CONFIG.currencySymbol) || title.includes("UGX")) &&
              title.toLowerCase().includes("from")
                ? "FROM"
                : ""}
            </span>
            <span className="mt-0.5 font-serif font-black text-3xl sm:text-6xl md:text-7xl lg:text-8xl tracking-tight leading-none tabular-nums text-black drop-shadow-sm">
              {(title.includes(CURRENCY_CONFIG.currencySymbol) || title.includes("UGX")) &&
              title.toLowerCase().includes("from")
                ? title.replace(/from/i, "").trim()
                : title}
            </span>
            <span className="mt-2.5 sm:mt-5 inline-flex items-center justify-center px-4 sm:px-8 py-1.5 sm:py-2.5 rounded-full text-[9px] sm:text-xs font-black uppercase tracking-[0.14em] shadow-md bg-[#fdd835] text-black group-hover:bg-yellow-400 transition-colors">
              {ctaText}
            </span>
          </div>
        </Link>
      </div>
    </section>
  );
}
