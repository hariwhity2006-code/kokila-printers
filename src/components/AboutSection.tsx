import React from "react";
import Image from "next/image";
import { BUSINESS_CONFIG } from "@/config/business";

export function AboutSection() {
  return (
    <section
      id="about"
      className="border-b border-[#E8E5DF] bg-white py-16 sm:py-24"
    >
      <div className="mx-auto max-w-[1200px] px-5 sm:px-8">
        {/* Editorial Statement Header */}
        <div className="reveal max-w-3xl border-b border-[#E8E5DF] pb-8">
          <p className="inline-flex items-center gap-2.5 text-[11px] font-semibold tracking-[0.18em] text-[#99804E] uppercase">
            <span className="h-[2px] w-5 bg-[#B49A68]" aria-hidden="true" />
            {BUSINESS_CONFIG.about.eyebrow}
          </p>
          <h2 className="mt-3 font-serif text-3xl leading-[1.18] font-bold tracking-tight text-[#17283D] sm:text-4xl">
            {BUSINESS_CONFIG.about.heading}
          </h2>
        </div>

        {/* Asymmetric Editorial Spread: 7 cols photography + 5 cols narrative */}
        <div className="mt-10 grid items-start gap-10 lg:grid-cols-12 lg:gap-12">
          <figure className="reveal lg:col-span-7">
            <div className="relative aspect-[16/10] w-full overflow-hidden border border-[#E8E5DF] bg-[#FAF9F6]">
              <Image
                src={BUSINESS_CONFIG.about.image}
                alt={BUSINESS_CONFIG.about.imageAlt}
                fill
                sizes="(max-width: 1024px) 100vw, 58vw"
                className="object-cover transition-transform duration-500 ease-out hover:scale-[1.02]"
              />
            </div>
            <figcaption className="mt-3 border-l-2 border-[#B49A68] pl-3 text-[12.5px] text-[#5A5A5A]">
              {BUSINESS_CONFIG.about.imageCaption}
            </figcaption>
          </figure>

          <div className="reveal lg:col-span-5">
            <p className="text-[15.5px] leading-[1.75] text-[#292929]/90 sm:text-[16px]">
              {BUSINESS_CONFIG.about.description}
            </p>

            <div className="mt-8 space-y-6 border-t border-[#E8E5DF] pt-6">
              {BUSINESS_CONFIG.about.pillars.map((pillar) => (
                <div key={pillar.title}>
                  <h3 className="font-serif text-[18px] font-bold text-[#17283D]">
                    {pillar.title}
                  </h3>
                  <p className="mt-1.5 text-[14.5px] leading-[1.68] text-[#5A5A5A]">
                    {pillar.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
