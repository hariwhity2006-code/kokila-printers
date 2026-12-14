"use client";

import React, { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";
import { BUSINESS_CONFIG } from "@/config/business";
import { BrandLogo } from "@/components/BrandLogo";

interface NavbarProps {
  onRequestQuoteClick: () => void;
}

export function Navbar({ onRequestQuoteClick }: NavbarProps) {
  const [activeSection, setActiveSection] = useState<string>("home");
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const sectionIds = [
      ...BUSINESS_CONFIG.navigation.map((item) => item.id),
      "quote",
    ];
    const elements = sectionIds
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => Boolean(el));

    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible.length > 0) {
          const topId = visible[0].target.id;
          setActiveSection(topId === "quote" ? "contact" : topId);
        }
      },
      {
        rootMargin: "-25% 0px -55% 0px",
        threshold: [0.1, 0.25, 0.5],
      }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  const handleNavClick = (id: string) => {
    setMobileMenuOpen(false);
    const target = document.getElementById(id);
    if (target) {
      target.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <header className="sticky top-0 z-50 w-full border-b border-[#E8E5DF] bg-white">
      <nav
        className="mx-auto flex h-[84px] max-w-[1200px] items-center justify-between px-5 sm:px-8"
        aria-label="Primary Navigation"
      >
        <a
          href="#home"
          onClick={(e) => {
            e.preventDefault();
            handleNavClick("home");
          }}
          className="focus:outline-none focus-visible:ring-2 focus-visible:ring-[#B49A68]"
          aria-label="Kokila Printers Home"
        >
          <BrandLogo variant="dark" />
        </a>

        {/* Navigation Links + Request a Quote CTA */}
        <div className="flex items-center gap-7 lg:gap-9">
          <div className="hidden items-center gap-7 lg:flex">
            {BUSINESS_CONFIG.navigation.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <a
                  key={item.id}
                  href={item.href}
                  onClick={(e) => {
                    e.preventDefault();
                    handleNavClick(item.id);
                  }}
                  aria-current={isActive ? "page" : undefined}
                  className={`relative py-2 text-[14px] font-medium tracking-[0.02em] transition-colors ${
                    isActive
                      ? "text-[#17283D]"
                      : "text-[#5A5A5A] hover:text-[#17283D]"
                  }`}
                >
                  {item.label}
                  {isActive && (
                    <span
                      className="absolute right-0 bottom-0 left-0 h-[2px] bg-[#B49A68]"
                      aria-hidden="true"
                    />
                  )}
                </a>
              );
            })}
          </div>

          <button
            type="button"
            onClick={() => {
              setMobileMenuOpen(false);
              onRequestQuoteClick();
            }}
            className="hidden cursor-pointer bg-[#17283D] px-5 py-2.5 text-[13px] font-semibold tracking-wide text-white transition-colors hover:bg-[#101D2D] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#B49A68] sm:inline-flex"
          >
            Request a Quote
          </button>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            className="inline-flex h-10 w-10 cursor-pointer items-center justify-center border border-[#E8E5DF] text-[#17283D] transition-colors hover:bg-[#FAF9F6] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#B49A68] lg:hidden"
            aria-expanded={mobileMenuOpen}
            aria-controls="mobile-nav-drawer"
            aria-label={mobileMenuOpen ? "Close navigation menu" : "Open navigation menu"}
          >
            {mobileMenuOpen ? (
              <X className="h-5 w-5" aria-hidden="true" />
            ) : (
              <Menu className="h-5 w-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </nav>

      {/* Mobile Navigation Drawer */}
      <div
        id="mobile-nav-drawer"
        className={`overflow-hidden border-t border-[#E8E5DF] bg-white transition-all duration-200 lg:hidden ${
          mobileMenuOpen ? "max-h-[400px] opacity-100" : "max-h-0 border-t-0 opacity-0"
        }`}
      >
        <div className="mx-auto max-w-[1200px] space-y-1 px-5 pt-3 pb-5 sm:px-8">
          {BUSINESS_CONFIG.navigation.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <a
                key={item.id}
                href={item.href}
                onClick={(e) => {
                  e.preventDefault();
                  handleNavClick(item.id);
                }}
                aria-current={isActive ? "page" : undefined}
                className={`block border-l-2 px-4 py-2.5 text-[15px] font-medium transition-colors ${
                  isActive
                    ? "border-[#B49A68] bg-[#FAF9F6] font-semibold text-[#17283D]"
                    : "border-transparent text-[#5A5A5A] hover:bg-[#FAF9F6] hover:text-[#17283D]"
                }`}
              >
                {item.label}
              </a>
            );
          })}
          <div className="pt-3">
            <button
              type="button"
              onClick={() => {
                setMobileMenuOpen(false);
                onRequestQuoteClick();
              }}
              className="w-full cursor-pointer bg-[#17283D] px-5 py-3 text-center text-sm font-semibold text-white transition-colors hover:bg-[#101D2D]"
            >
              Request a Quote
            </button>
          </div>
        </div>
      </div>
    </header>
  );
}
