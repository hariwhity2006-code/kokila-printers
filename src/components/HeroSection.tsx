import React from "react";
import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { BUSINESS_CONFIG } from "@/config/business";

interface HeroSectionProps {
  onExploreServices: () => void;
  onRequestQuote: () => void;
}

export function HeroSection({
  onExploreServices,
  onRequestQuote,
}: HeroSectionProps) {
  return (
    <section
      id="home"
      className="bg-[#FAF9F6] pt-8 pb-12 sm:pt-12 sm:pb-16 lg:pt-14 lg:pb-20"
    >
      <div className="mx-auto max-w-[1200px] px-5 sm:px-8">
        <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left Content Area (~45%) */}
          <div className="lg:col-span-5">
            <p className="inline-flex items-center gap-2.5 text-[11px] font-semibold tracking-[0.18em] text-[#99804E] uppercase">
              <span className="h-[2px] w-6 bg-[#B49A68]" aria-hidden="true" />
              {BUSINESS_CONFIG.hero.eyebrow}
            </p>

            <h1 className="mt-4 font-serif text-[36px] leading-[1.12] font-bold tracking-tight text-[#17283D] sm:text-[46px] lg:text-[52px]">
              {BUSINESS_CONFIG.hero.heading}
            </h1>

            <p className="mt-5 max-w-[44ch] text-[15.5px] leading-[1.7] text-[#292929]/85 sm:text-[16.5px]">
              {BUSINESS_CONFIG.hero.description}
            </p>

            <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center sm:gap-3.5">
              <button
                type="button"
                onClick={onExploreServices}
                className="inline-flex w-full cursor-pointer items-center justify-center gap-2 bg-[#17283D] px-6 py-3.5 text-[13.5px] font-semibold tracking-wide text-white transition-colors hover:bg-[#101D2D] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#B49A68] sm:w-auto"
              >
                Discover Our Services
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>

              <button
                type="button"
                onClick={onRequestQuote}
                className="inline-flex w-full cursor-pointer items-center justify-center border border-[#17283D] bg-white px-6 py-3.5 text-[13.5px] font-semibold tracking-wide text-[#17283D] transition-colors hover:bg-[#17283D] hover:text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-[#B49A68] sm:w-auto"
              >
                Request a Quote
              </button>
            </div>

            {/* Compact Credibility Strip */}
            <div className="mt-9 border-t border-[#E8E5DF] pt-5">
              <ul className="flex flex-wrap items-center gap-x-5 gap-y-2 text-[12.5px] font-medium text-[#5A5A5A]">
                {BUSINESS_CONFIG.hero.credibilityItems.map((item) => (
                  <li key={item} className="flex items-center gap-2">
                    <span
                      className="h-1.5 w-1.5 bg-[#B49A68]"
                      aria-hidden="true"
                    />
                    <span className="text-[#292929]">{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Right Layered Photography Composition (~55%) */}
          <div className="lg:col-span-7">
            <div className="relative pb-10 sm:pb-12">
              {/* Primary Press & Stationery Photograph */}
              <div className="relative aspect-[16/10] w-full overflow-hidden border border-[#E8E5DF] bg-white">
                <Image
                  src={BUSINESS_CONFIG.hero.mainImage}
                  alt={BUSINESS_CONFIG.hero.mainImageAlt}
                  fill
                  priority
                  sizes="(max-width: 1024px) 100vw, 56vw"
                  className="object-cover object-center"
                />
              </div>

              {/* Overlapping Product Frames */}
              <div className="pointer-events-none absolute right-3 bottom-0 left-3 flex items-end justify-between gap-4 sm:right-6 sm:left-6">
                <div className="relative aspect-[16/10] w-[44%] overflow-hidden border-[5px] border-[#FAF9F6] bg-white shadow-sm ring-1 ring-[#E8E5DF] sm:w-[40%]">
                  <Image
                    src={BUSINESS_CONFIG.hero.insetPrimaryImage}
                    alt={BUSINESS_CONFIG.hero.insetPrimaryAlt}
                    fill
                    priority
                    sizes="(max-width: 1024px) 44vw, 24vw"
                    className="object-cover"
                  />
                </div>

                <div className="relative aspect-[16/10] w-[36%] overflow-hidden border-[5px] border-[#FAF9F6] bg-white shadow-sm ring-1 ring-[#E8E5DF] sm:w-[32%]">
                  <Image
                    src={BUSINESS_CONFIG.hero.insetSecondaryImage}
                    alt={BUSINESS_CONFIG.hero.insetSecondaryAlt}
                    fill
                    priority
                    sizes="(max-width: 1024px) 36vw, 20vw"
                    className="object-cover"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
