import React from "react";
import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { BUSINESS_CONFIG, type QuoteCategory } from "@/config/business";

interface PrintingServicesSectionProps {
  onSelectService: (category: QuoteCategory, specificService: string) => void;
}

export function PrintingServicesSection({
  onSelectService,
}: PrintingServicesSectionProps) {
  const [wedding, visitingCards, multicolor, ...commercialSuite] =
    BUSINESS_CONFIG.printingServices;
  const secondaryFeatured = [visitingCards, multicolor];

  return (
    <section
      id="services"
      className="border-b border-[#E8E5DF] bg-[#FAF9F6] py-16 sm:py-24"
    >
      <div className="mx-auto max-w-[1200px] px-5 sm:px-8">
        {/* Portfolio Header */}
        <div className="reveal flex flex-col justify-between gap-4 border-b border-[#E8E5DF] pb-8 md:flex-row md:items-end">
          <div>
            <p className="inline-flex items-center gap-2.5 text-[11px] font-semibold tracking-[0.18em] text-[#99804E] uppercase">
              <span className="h-[2px] w-5 bg-[#B49A68]" aria-hidden="true" />
              Printing Portfolio
            </p>
            <h2 className="mt-3 font-serif text-3xl font-bold tracking-tight text-[#17283D] sm:text-4xl">
              Our Printing Services
            </h2>
          </div>
          <p className="max-w-[44ch] text-[15px] leading-relaxed text-[#5A5A5A]">
            From bespoke wedding invitations and corporate stationery to commercial bill books, binding, and everyday Xerox services.
          </p>
        </div>

        {/* Tier 1: Flagship Featured Spread — Wedding Invitations */}
        {wedding && (
          <article className="reveal group mt-10 grid overflow-hidden border border-[#E8E5DF] bg-white lg:grid-cols-12">
            <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#FAF9F6] lg:col-span-7 lg:aspect-auto lg:min-h-[340px]">
              <Image
                src={wedding.image}
                alt={wedding.imageAlt}
                fill
                sizes="(max-width: 1024px) 100vw, 58vw"
                className="object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
              />
            </div>

            <div className="flex flex-col justify-between p-6 sm:p-9 lg:col-span-5">
              <div>
                <p className="text-[11px] font-semibold tracking-[0.16em] text-[#99804E] uppercase">
                  Signature Craft
                </p>
                <h3 className="mt-2 font-serif text-2xl font-bold text-[#17283D] sm:text-[28px]">
                  {wedding.title}
                </h3>
                <div
                  className="mt-3 h-[2px] w-10 bg-[#B49A68]"
                  aria-hidden="true"
                />
                <p className="mt-4 text-[15px] leading-[1.7] text-[#5A5A5A]">
                  {wedding.description}
                </p>
              </div>

              <div className="mt-7 border-t border-[#E8E5DF] pt-5">
                <button
                  type="button"
                  onClick={() =>
                    onSelectService("Printing Services", wedding.title)
                  }
                  className="inline-flex cursor-pointer items-center gap-2 bg-[#17283D] px-5 py-2.5 text-[13px] font-semibold tracking-wide text-white transition-colors hover:bg-[#101D2D] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#B49A68]"
                >
                  Request a Quote
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </button>
              </div>
            </div>
          </article>
        )}

        {/* Tier 2: Secondary Featured Pair — Visiting Cards & Multicolor Invitations */}
        <div className="mt-8 grid gap-8 md:grid-cols-2">
          {secondaryFeatured.map((service) => (
            <article
              key={service.id}
              className="reveal group flex flex-col border border-[#E8E5DF] bg-white"
            >
              <div className="relative aspect-[16/10] w-full overflow-hidden border-b border-[#E8E5DF] bg-[#FAF9F6]">
                <Image
                  src={service.image}
                  alt={service.imageAlt}
                  fill
                  sizes="(max-width: 768px) 100vw, 50vw"
                  className="object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                />
              </div>

              <div className="flex flex-1 flex-col p-6 sm:p-7">
                <h3 className="font-serif text-[22px] font-bold text-[#17283D]">
                  {service.title}
                </h3>
                <p className="mt-2.5 flex-1 text-[14.5px] leading-[1.68] text-[#5A5A5A]">
                  {service.description}
                </p>

                <div className="mt-5">
                  <button
                    type="button"
                    onClick={() =>
                      onSelectService("Printing Services", service.title)
                    }
                    className="inline-flex cursor-pointer items-center gap-1.5 border-b border-[#B49A68] pb-0.5 text-[13.5px] font-semibold text-[#17283D] transition-colors hover:border-[#17283D] hover:text-[#99804E] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#B49A68]"
                  >
                    Request Quote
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

        {/* Tier 3: Commercial & Document Suite — Bill Books, Spiral Binding, Book Binding, Xerox */}
        <div className="mt-10 border-t border-[#E8E5DF] pt-10">
          <div className="grid gap-x-6 gap-y-9 sm:grid-cols-2 lg:grid-cols-4">
            {commercialSuite.map((service) => (
              <article
                key={service.id}
                className="reveal group flex flex-col border-b border-[#E8E5DF] pb-5"
              >
                <div className="relative aspect-[4/3] w-full overflow-hidden border border-[#E8E5DF] bg-white">
                  <Image
                    src={service.image}
                    alt={service.imageAlt}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                    className="object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                  />
                </div>

                <div className="mt-4 flex flex-1 flex-col">
                  <h3 className="font-serif text-[19px] font-bold text-[#17283D]">
                    {service.title}
                  </h3>
                  <p className="mt-2 flex-1 text-[13.5px] leading-[1.65] text-[#5A5A5A]">
                    {service.description}
                  </p>

                  <div className="mt-4">
                    <button
                      type="button"
                      onClick={() =>
                        onSelectService("Printing Services", service.title)
                      }
                      className="inline-flex cursor-pointer items-center gap-1.5 border-b border-[#B49A68] pb-0.5 text-[13px] font-semibold text-[#17283D] transition-colors hover:border-[#17283D] hover:text-[#99804E] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#B49A68]"
                    >
                      Request Quote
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
      </div>
    </section>
  );
}
