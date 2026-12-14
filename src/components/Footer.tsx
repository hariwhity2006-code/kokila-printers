import React from "react";
import { BUSINESS_CONFIG, type QuoteCategory } from "@/config/business";
import { BrandLogo } from "@/components/BrandLogo";

interface FooterProps {
  onSelectService?: (category: QuoteCategory, specificService: string) => void;
}

export function Footer({ onSelectService }: FooterProps) {
  const activeSocials = BUSINESS_CONFIG.socialLinks.filter(
    (item) => item.href && item.href.trim().length > 0
  );

  return (
    <footer className="bg-[#101D2D] text-slate-300">
      <div className="mx-auto max-w-[1200px] px-5 py-14 sm:px-8">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-12">
          {/* Brand Introduction */}
          <div className="lg:col-span-3">
            <BrandLogo variant="light" />
            <p className="mt-4 max-w-[34ch] text-[13.5px] leading-relaxed text-slate-300/85">
              Professional printing press and United India Insurance assistance in Kottaipattinam, Tamil Nadu. Dedicated to print quality and dependable customer service for 26 years.
            </p>

            {activeSocials.length > 0 && (
              <div className="mt-6 flex flex-wrap items-center gap-4 text-[12.5px]">
                {activeSocials.map((social) => (
                  <a
                    key={social.id}
                    href={social.href}
                    target={social.href.startsWith("http") ? "_blank" : undefined}
                    rel={
                      social.href.startsWith("http")
                        ? "noopener noreferrer"
                        : undefined
                    }
                    className="border-b border-[#B49A68]/60 pb-0.5 font-medium text-slate-200 transition-colors hover:border-[#B49A68] hover:text-[#B49A68]"
                  >
                    {social.label}
                  </a>
                ))}
              </div>
            )}
          </div>

          {/* Quick Navigation */}
          <div className="lg:col-span-2">
            <h3 className="text-[11px] font-semibold tracking-[0.16em] text-[#B49A68] uppercase">
              Navigation
            </h3>
            <ul className="mt-4 space-y-2.5 text-[13.5px]">
              {BUSINESS_CONFIG.navigation.map((nav) => (
                <li key={nav.id}>
                  <a
                    href={nav.href}
                    className="transition-colors hover:text-white"
                  >
                    {nav.label}
                  </a>
                </li>
              ))}
              <li>
                <a href="#quote" className="transition-colors hover:text-white">
                  Request a Quote
                </a>
              </li>
            </ul>
          </div>

          {/* Printing Services */}
          <div className="lg:col-span-2">
            <h3 className="text-[11px] font-semibold tracking-[0.16em] text-[#B49A68] uppercase">
              Printing
            </h3>
            <ul className="mt-4 space-y-2 text-[13.5px]">
              {BUSINESS_CONFIG.printingServices.map((service) => (
                <li key={service.id}>
                  {onSelectService ? (
                    <button
                      type="button"
                      onClick={() =>
                        onSelectService("Printing Services", service.title)
                      }
                      className="cursor-pointer text-left transition-colors hover:text-white"
                    >
                      {service.title}
                    </button>
                  ) : (
                    <a
                      href="#services"
                      className="transition-colors hover:text-white"
                    >
                      {service.title}
                    </a>
                  )}
                </li>
              ))}
            </ul>
          </div>

          {/* Insurance Services */}
          <div className="lg:col-span-2">
            <h3 className="text-[11px] font-semibold tracking-[0.16em] text-[#B49A68] uppercase">
              Insurance
            </h3>
            <ul className="mt-4 space-y-2 text-[13.5px]">
              {BUSINESS_CONFIG.insuranceServices.map((ins) => (
                <li key={ins.id}>
                  {onSelectService ? (
                    <button
                      type="button"
                      onClick={() => onSelectService(ins.category, ins.title)}
                      className="cursor-pointer text-left transition-colors hover:text-white"
                    >
                      {ins.title}
                    </button>
                  ) : (
                    <a
                      href="#insurance"
                      className="transition-colors hover:text-white"
                    >
                      {ins.title}
                    </a>
                  )}
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Information */}
          <div className="lg:col-span-3">
            <h3 className="text-[11px] font-semibold tracking-[0.16em] text-[#B49A68] uppercase">
              Contact
            </h3>
            <div className="mt-4 space-y-2.5 text-[13px] text-slate-300/90">
              <p className="leading-relaxed">
                {BUSINESS_CONFIG.contact.addressLines.join(" ")}
              </p>
              <p>
                <a
                  href={BUSINESS_CONFIG.contact.phoneHref}
                  className="transition-colors hover:text-white"
                >
                  {BUSINESS_CONFIG.contact.phoneDisplay}
                </a>
              </p>
              <p>
                <a
                  href={BUSINESS_CONFIG.contact.emailHref}
                  className="transition-colors hover:text-white"
                >
                  {BUSINESS_CONFIG.contact.email}
                </a>
              </p>
            </div>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-start justify-between gap-3 border-t border-white/15 pt-6 pb-12 text-[12px] text-slate-400 sm:flex-row sm:items-center sm:pb-0 sm:pr-14">
          <p>{BUSINESS_CONFIG.copyright}</p>
          <p>{BUSINESS_CONFIG.contact.fullAddress}</p>
        </div>
      </div>
    </footer>
  );
}
