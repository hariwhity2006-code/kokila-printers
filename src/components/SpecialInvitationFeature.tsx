import React from "react";
import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { BUSINESS_CONFIG, type QuoteCategory } from "@/config/business";

interface SpecialInvitationFeatureProps {
  onRequestInvitationQuote: (
    category: QuoteCategory,
    specificService: string
  ) => void;
}

export function SpecialInvitationFeature({
  onRequestInvitationQuote,
}: SpecialInvitationFeatureProps) {
  const feature = BUSINESS_CONFIG.specialInvitationFeature;

  return (
    <section className="bg-[#101D2D] py-16 text-white sm:py-24">
      <div className="mx-auto max-w-[1200px] px-5 sm:px-8">
        <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left Luxury Stationery Editorial Copy */}
          <div className="reveal lg:col-span-5">
            <p className="inline-flex items-center gap-2.5 text-[11px] font-semibold tracking-[0.18em] text-[#B49A68] uppercase">
              <span className="h-[2px] w-5 bg-[#B49A68]" aria-hidden="true" />
              {feature.eyebrow}
            </p>

            <h2 className="mt-4 font-serif text-3xl leading-[1.16] font-bold tracking-tight text-white sm:text-4xl">
              {feature.heading}
            </h2>

            <p className="mt-5 text-[15.5px] leading-[1.75] text-slate-300">
              {feature.description}
            </p>

            <ul className="mt-6 space-y-2 border-t border-white/15 pt-5 text-[13.5px] text-slate-300">
              <li className="flex items-center gap-2.5">
                <span className="h-1.5 w-1.5 bg-[#B49A68]" aria-hidden="true" />
                Traditional &amp; contemporary South Indian wedding suites
              </li>
              <li className="flex items-center gap-2.5">
                <span className="h-1.5 w-1.5 bg-[#B49A68]" aria-hidden="true" />
                Tamil &amp; English layout proofing before final print
              </li>
              <li className="flex items-center gap-2.5">
                <span className="h-1.5 w-1.5 bg-[#B49A68]" aria-hidden="true" />
                Coordinated envelopes, gold foil accents &amp; multicolor cards
              </li>
            </ul>

            <div className="mt-8">
              <button
                type="button"
                onClick={() =>
                  onRequestInvitationQuote(
                    "Printing Services",
                    "Wedding Invitations"
                  )
                }
                className="inline-flex cursor-pointer items-center gap-2 bg-[#B49A68] px-6 py-3.5 text-[13.5px] font-semibold tracking-wide text-[#101D2D] transition-colors hover:bg-[#C8B184] focus:outline-none focus-visible:ring-2 focus-visible:ring-white"
              >
                Request an Invitation Quote
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
          </div>

          {/* Right Dual Invitation Photography Spread */}
          <div className="reveal lg:col-span-7">
            <div className="grid gap-4 sm:grid-cols-12 sm:items-end">
              <div className="relative aspect-[4/3] overflow-hidden border border-white/15 bg-[#17283D] sm:col-span-7">
                <Image
                  src={feature.primaryImage}
                  alt={feature.primaryAlt}
                  fill
                  sizes="(max-width: 640px) 100vw, 35vw"
                  className="object-cover transition-transform duration-500 ease-out hover:scale-[1.03]"
                />
              </div>

              <div className="relative aspect-[4/3] overflow-hidden border border-white/15 bg-[#17283D] sm:col-span-5">
                <Image
                  src={feature.secondaryImage}
                  alt={feature.secondaryAlt}
                  fill
                  sizes="(max-width: 640px) 100vw, 25vw"
                  className="object-cover transition-transform duration-500 ease-out hover:scale-[1.03]"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
