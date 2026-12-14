import React from "react";
import { Award, CheckCircle2, Clock, Users } from "lucide-react";
import { BUSINESS_CONFIG } from "@/config/business";

const FEATURE_ICONS = [Award, Clock, CheckCircle2, Users];

export function WhyChooseSection() {
  return (
    <section className="border-b border-[#E8E5DF] bg-[#FAF9F6] py-16 sm:py-20">
      <div className="mx-auto max-w-[1200px] px-5 sm:px-8">
        <div className="grid gap-10 lg:grid-cols-12 lg:items-start">
          {/* Left Editorial Heading */}
          <div className="reveal lg:col-span-4">
            <p className="inline-flex items-center gap-2.5 text-[11px] font-semibold tracking-[0.18em] text-[#99804E] uppercase">
              <span className="h-[2px] w-5 bg-[#B49A68]" aria-hidden="true" />
              Why Kokila Printers
            </p>
            <h2 className="mt-3 font-serif text-3xl leading-[1.18] font-bold tracking-tight text-[#17283D]">
              Trusted by Families &amp; Local Businesses.
            </h2>
            <p className="mt-4 text-[14.5px] leading-[1.7] text-[#5A5A5A]">
              Twenty-six years of steady craftsmanship in print and straightforward assistance on every insurance renewal.
            </p>
          </div>

          {/* Right Compact 4-Feature Architectural Grid */}
          <div className="reveal grid divide-y divide-[#E8E5DF] border-t border-b border-[#E8E5DF] sm:grid-cols-2 sm:divide-y-0 sm:border-t-0 sm:border-b-0 sm:gap-x-8 sm:gap-y-0 lg:col-span-8">
            {BUSINESS_CONFIG.whyChooseUs.map((feature, index) => {
              const Icon = FEATURE_ICONS[index % FEATURE_ICONS.length];
              return (
                <div
                  key={feature.id}
                  className="py-6 sm:border-t sm:border-[#E8E5DF]"
                >
                  <div className="flex items-center gap-3">
                    <Icon
                      className="h-4.5 w-4.5 shrink-0 text-[#B49A68]"
                      strokeWidth={1.65}
                      aria-hidden="true"
                    />
                    <h3 className="font-serif text-[18px] font-bold text-[#17283D]">
                      {feature.title}
                    </h3>
                  </div>
                  <p className="mt-2 pl-7 text-[14px] leading-[1.68] text-[#5A5A5A]">
                    {feature.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
