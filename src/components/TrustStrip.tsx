import React from "react";
import { BUSINESS_CONFIG } from "@/config/business";

export function TrustStrip() {
  return (
    <section
      aria-label="Business Highlights"
      className="border-y border-[#101D2D] bg-[#17283D] text-white"
    >
      <div className="mx-auto max-w-[1200px] px-5 sm:px-8">
        <div className="grid divide-y divide-white/15 sm:grid-cols-2 sm:divide-y-0 lg:grid-cols-4 lg:divide-x lg:divide-white/15">
          {BUSINESS_CONFIG.trustStrip.map((item) => (
            <div
              key={item.title}
              className="py-5 sm:px-6 sm:first:pl-0 lg:py-6 lg:last:pr-0"
            >
              <div className="flex items-center gap-2">
                <span className="h-[2px] w-4 bg-[#B49A68]" aria-hidden="true" />
                <p className="font-serif text-[16px] font-bold tracking-wide text-white">
                  {item.title}
                </p>
              </div>
              <p className="mt-1.5 pl-6 text-[13px] leading-snug text-slate-300">
                {item.detail}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
