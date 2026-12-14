"use client";

import React, { useCallback, useState } from "react";
import { type QuoteCategory } from "@/config/business";
import { Navbar } from "@/components/Navbar";
import { HeroSection } from "@/components/HeroSection";
import { TrustStrip } from "@/components/TrustStrip";
import { AboutSection } from "@/components/AboutSection";
import { PrintingServicesSection } from "@/components/PrintingServicesSection";
import { SpecialInvitationFeature } from "@/components/SpecialInvitationFeature";
import { InsuranceSection } from "@/components/InsuranceSection";
import { WhyChooseSection } from "@/components/WhyChooseSection";
import {
  ContactAndQuoteSection,
  type QuotePrefill,
} from "@/components/ContactAndQuoteSection";
import { Footer } from "@/components/Footer";
import { BackToTop } from "@/components/BackToTop";
import { ScrollRevealObserver } from "@/components/ScrollRevealObserver";

export function KokilaWebsite() {
  const [quotePrefill, setQuotePrefill] = useState<QuotePrefill | null>(null);

  const scrollToSection = useCallback((id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    }
  }, []);

  const handleSelectServiceForQuote = useCallback(
    (category: QuoteCategory, specificService: string) => {
      setQuotePrefill((prev) => ({
        category,
        specificService,
        trigger: (prev?.trigger ?? 0) + 1,
      }));
      scrollToSection("quote");
    },
    [scrollToSection]
  );

  return (
    <div className="flex min-h-screen flex-col bg-[#FAF9F6] text-[#292929]">
      <ScrollRevealObserver />

      <Navbar onRequestQuoteClick={() => scrollToSection("quote")} />

      <main className="flex-1">
        <HeroSection
          onExploreServices={() => scrollToSection("services")}
          onRequestQuote={() => scrollToSection("quote")}
        />

        <TrustStrip />

        <AboutSection />

        <PrintingServicesSection onSelectService={handleSelectServiceForQuote} />

        <SpecialInvitationFeature
          onRequestInvitationQuote={handleSelectServiceForQuote}
        />

        <InsuranceSection onSelectInsurance={handleSelectServiceForQuote} />

        <WhyChooseSection />

        <ContactAndQuoteSection prefill={quotePrefill} />
      </main>

      <Footer onSelectService={handleSelectServiceForQuote} />

      <BackToTop />
    </div>
  );
}
