import React from "react";
import Image from "next/image";

interface BrandLogoProps {
  variant?: "light" | "dark";
  className?: string;
}

export function BrandLogo({ variant = "dark", className = "" }: BrandLogoProps) {
  const isLight = variant === "light";

  return (
    <div className={`inline-flex items-center gap-3 ${className}`}>
      <div
        className={`flex shrink-0 items-center justify-center ${
          isLight
            ? "border border-[#B49A68]/60 bg-white px-2 py-1.5"
            : "bg-transparent"
        }`}
      >
        <Image
          src="/images/kokila-horse.png"
          alt="Kokila Printers Emblem"
          width={596}
          height={370}
          priority={!isLight}
          className={
            isLight
              ? "h-9 w-auto object-contain mix-blend-multiply"
              : "h-10 w-auto object-contain mix-blend-multiply sm:h-12"
          }
        />
      </div>

      <div className="leading-none">
        <span
          className={`block font-serif text-[19px] font-bold tracking-[0.03em] sm:text-[21px] ${
            isLight ? "text-white" : "text-[#17283D]"
          }`}
        >
          KOKILA PRINTERS
        </span>
        <span
          className={`mt-1.5 block text-[10.5px] font-semibold tracking-[0.18em] uppercase ${
            isLight ? "text-[#B49A68]" : "text-[#5A5A5A]"
          }`}
        >
          Printing &amp; Insurance
        </span>
      </div>
    </div>
  );
}

export function UnitedIndiaPanel({ className = "" }: { className?: string }) {
  return (
    <div
      className={`border border-[#17283D] bg-[#17283D] p-6 text-white sm:p-7 ${className}`}
    >
      <div className="flex items-start gap-4">
        <div
          className="flex h-11 w-11 shrink-0 items-center justify-center border border-[#B49A68]/60 bg-[#101D2D]"
          aria-hidden="true"
        >
          <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none">
            <path
              d="M12 2.5L4.5 5.8V11.6C4.5 16.5 7.7 20.9 12 22C16.3 20.9 19.5 16.5 19.5 11.6V5.8L12 2.5Z"
              stroke="#B49A68"
              strokeWidth="1.75"
              strokeLinejoin="round"
            />
            <path
              d="M9 12.2L11.1 14.3L15.3 10.1"
              stroke="#FFFFFF"
              strokeWidth="1.8"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </div>
        <div>
          <p className="text-[10.5px] font-semibold tracking-[0.18em] text-[#B49A68] uppercase">
            Policy Assistance &amp; Renewals
          </p>
          <h3 className="mt-1 font-serif text-xl font-bold text-white">
            United India Insurance
          </h3>
          <p className="mt-2 text-[13.5px] leading-relaxed text-slate-300">
            Kokila Printers provides local policy assistance, documentation guidance, and renewal support for United India Insurance motor, commercial, and family plans.
          </p>
        </div>
      </div>
    </div>
  );
}
