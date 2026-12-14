import React from "react";
import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { BUSINESS_CONFIG, type QuoteCategory } from "@/config/business";
import { UnitedIndiaPanel } from "@/components/BrandLogo";

interface InsuranceSectionProps {
  onSelectInsurance: (category: QuoteCategory, specificService: string) => void;
}

export function InsuranceSection({ onSelectInsurance }: InsuranceSectionProps) {
  const motorPrimary = BUSINESS_CONFIG.insuranceServices.slice(0, 3);
  const commercialHeavy = BUSINESS_CONFIG.insuranceServices.slice(3, 5);
  const personalCare = BUSINESS_CONFIG.insuranceServices.slice(5, 7);

  return (
    <section
      id="insurance"
      className="border-b border-[#E8E5DF] bg-white py-16 sm:py-24"
    >
      <div className="mx-auto max-w-[1200px] px-5 sm:px-8">
        {/* White & Navy Split Section Header */}
        <div className="reveal grid items-center gap-8 border-b border-[#E8E5DF] pb-10 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <p className="inline-flex items-center gap-2.5 text-[11px] font-semibold tracking-[0.18em] text-[#99804E] uppercase">
              <span className="h-[2px] w-5 bg-[#B49A68]" aria-hidden="true" />
              Insurance Services
            </p>
            <h2 className="mt-3 font-serif text-3xl font-bold tracking-tight text-[#17283D] sm:text-4xl">
              Protection for Every Journey.
            </h2>
            <p className="mt-4 max-w-[54ch] text-[15.5px] leading-[1.7] text-[#5A5A5A]">
              From everyday cars and two-wheelers to commercial autos, JCBs, passenger buses, and family medical protection, we assist you with clear documentation and timely renewals.
            </p>

            <div className="mt-6">
              <button
                type="button"
                onClick={() =>
                  onSelectInsurance("Vehicle Insurance", "Car Insurance")
                }
                className="inline-flex cursor-pointer items-center gap-2 bg-[#17283D] px-6 py-3 text-[13.5px] font-semibold tracking-wide text-white transition-colors hover:bg-[#101D2D] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#B49A68]"
              >
                Get Insurance Quote
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
          </div>

          <div className="lg:col-span-5">
            <UnitedIndiaPanel />
          </div>
        </div>

        {/* Motor & Commercial Vehicles — Row 1 (3 columns) */}
        <div className="mt-12">
          <p className="reveal text-[11px] font-semibold tracking-[0.16em] text-[#5A5A5A] uppercase">
            Motor &amp; Commercial Vehicle Coverage
          </p>

          <div className="mt-5 grid gap-7 sm:grid-cols-2 lg:grid-cols-3">
            {motorPrimary.map((item) => (
              <article
                key={item.id}
                className="reveal group flex flex-col border border-[#E8E5DF] bg-white transition-colors hover:border-[#B49A68]"
              >
                <div className="relative aspect-[16/10] w-full overflow-hidden border-b border-[#E8E5DF] bg-[#FAF9F6]">
                  <Image
                    src={item.image}
                    alt={item.imageAlt}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    className="object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                  />
                </div>

                <div className="flex flex-1 flex-col p-6">
                  <p className="text-[11px] font-semibold tracking-[0.14em] text-[#99804E] uppercase">
                    {item.category}
                  </p>
                  <h3 className="mt-1.5 font-serif text-[21px] font-bold text-[#17283D]">
                    {item.title}
                  </h3>
                  <p className="mt-2.5 flex-1 text-[14.5px] leading-[1.65] text-[#5A5A5A]">
                    {item.description}
                  </p>

                  <div className="mt-5 border-t border-[#E8E5DF] pt-4">
                    <button
                      type="button"
                      onClick={() => onSelectInsurance(item.category, item.title)}
                      className="inline-flex cursor-pointer items-center gap-1.5 text-[13.5px] font-semibold text-[#17283D] transition-colors hover:text-[#99804E] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#B49A68]"
                    >
                      Get Insurance Quote
                      <ArrowRight
                        className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5"
                        aria-hidden="true"
                      />
                    </button>
                  </div>
                </div>
              </article>
            ))}
          </div>

          {/* Commercial & Heavy Equipment — Row 2 (2 horizontal split cards) */}
          <div className="mt-7 grid gap-7 md:grid-cols-2">
            {commercialHeavy.map((item) => (
              <article
                key={item.id}
                className="reveal group grid overflow-hidden border border-[#E8E5DF] bg-white transition-colors hover:border-[#B49A68] sm:grid-cols-12"
              >
                <div className="relative aspect-[16/10] w-full overflow-hidden border-b border-[#E8E5DF] bg-[#FAF9F6] sm:col-span-5 sm:aspect-auto sm:min-h-[210px] sm:border-r sm:border-b-0">
                  <Image
                    src={item.image}
                    alt={item.imageAlt}
                    fill
                    sizes="(max-width: 640px) 100vw, 24vw"
                    className="object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                  />
                </div>

                <div className="flex flex-col justify-between p-6 sm:col-span-7">
                  <div>
                    <p className="text-[11px] font-semibold tracking-[0.14em] text-[#99804E] uppercase">
                      {item.category}
                    </p>
                    <h3 className="mt-1.5 font-serif text-[21px] font-bold text-[#17283D]">
                      {item.title}
                    </h3>
                    <p className="mt-2 text-[14px] leading-[1.65] text-[#5A5A5A]">
                      {item.description}
                    </p>
                  </div>

                  <div className="mt-5 border-t border-[#E8E5DF] pt-4">
                    <button
                      type="button"
                      onClick={() => onSelectInsurance(item.category, item.title)}
                      className="inline-flex cursor-pointer items-center gap-1.5 text-[13.5px] font-semibold text-[#17283D] transition-colors hover:text-[#99804E] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#B49A68]"
                    >
                      Get Insurance Quote
                      <ArrowRight
                        className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5"
                        aria-hidden="true"
                      />
                    </button>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>

        {/* Health & Personal Protection — Track 2 */}
        <div className="mt-12 border-t border-[#E8E5DF] pt-10">
          <p className="reveal text-[11px] font-semibold tracking-[0.16em] text-[#5A5A5A] uppercase">
            Health &amp; Personal Protection
          </p>

          <div className="mt-5 grid gap-7 md:grid-cols-2">
            {personalCare.map((item) => (
              <article
                key={item.id}
                className="reveal group grid overflow-hidden border border-[#E8E5DF] bg-[#FAF9F6] transition-colors hover:border-[#B49A68] sm:grid-cols-12"
              >
                <div className="relative aspect-[16/10] w-full overflow-hidden border-b border-[#E8E5DF] bg-white sm:col-span-5 sm:aspect-auto sm:min-h-[220px] sm:border-r sm:border-b-0">
                  <Image
                    src={item.image}
                    alt={item.imageAlt}
                    fill
                    sizes="(max-width: 640px) 100vw, 24vw"
                    className="object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                  />
                </div>

                <div className="flex flex-col justify-between p-6 sm:col-span-7">
                  <div>
                    <p className="text-[11px] font-semibold tracking-[0.14em] text-[#99804E] uppercase">
                      {item.category}
                    </p>
                    <h3 className="mt-1.5 font-serif text-[21px] font-bold text-[#17283D]">
                      {item.title}
                    </h3>
                    <p className="mt-2 text-[14px] leading-[1.65] text-[#5A5A5A]">
                      {item.description}
                    </p>
                  </div>

                  <div className="mt-5 border-t border-[#E8E5DF] pt-4">
                    <button
                      type="button"
                      onClick={() => onSelectInsurance(item.category, item.title)}
                      className="inline-flex cursor-pointer items-center gap-1.5 text-[13.5px] font-semibold text-[#17283D] transition-colors hover:text-[#99804E] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#B49A68]"
                    >
                      Get Insurance Quote
                      <ArrowRight
                        className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5"
                        aria-hidden="true"
                      />
                    </button>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>

        {/* Insurer Disclaimer */}
        <p className="reveal mt-10 border border-[#E8E5DF] bg-[#FAF9F6] px-5 py-4 text-[13px] leading-relaxed text-[#5A5A5A]">
          <strong className="font-semibold text-[#17283D]">Disclaimer:</strong>{" "}
          {BUSINESS_CONFIG.insuranceDisclaimer}
        </p>
      </div>
    </section>
  );
}
