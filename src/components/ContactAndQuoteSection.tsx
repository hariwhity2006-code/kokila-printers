"use client";

import React, { useEffect, useRef, useState } from "react";
import {
  AlertCircle,
  CheckCircle2,
  Clock,
  ExternalLink,
  Loader2,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
  Send,
} from "lucide-react";
import { BUSINESS_CONFIG, type QuoteCategory } from "@/config/business";
import {
  validateQuoteInput,
  type QuoteFormErrors,
} from "@/lib/validation";

export interface QuotePrefill {
  category: QuoteCategory;
  specificService: string;
  trigger: number;
}

interface ContactAndQuoteSectionProps {
  prefill: QuotePrefill | null;
}

const SERVICE_OPTIONS_BY_CATEGORY: Record<QuoteCategory, string[]> = {
  "Printing Services": [
    ...BUSINESS_CONFIG.printingServices.map((s) => s.title),
    "Custom Printing Requirement",
  ],
  "Vehicle Insurance": BUSINESS_CONFIG.insuranceServices
    .filter((s) => s.category === "Vehicle Insurance")
    .map((s) => s.title),
  "Health Insurance": BUSINESS_CONFIG.insuranceServices
    .filter((s) => s.category === "Health Insurance")
    .map((s) => s.title),
  "Accident Insurance": BUSINESS_CONFIG.insuranceServices
    .filter((s) => s.category === "Accident Insurance")
    .map((s) => s.title),
  Other: [
    ...BUSINESS_CONFIG.printingServices.map((s) => s.title),
    ...BUSINESS_CONFIG.insuranceServices.map((s) => s.title),
    "Other / General Enquiry",
  ],
};

export function ContactAndQuoteSection({
  prefill,
}: ContactAndQuoteSectionProps) {
  const [fullName, setFullName] = useState("");
  const [mobile, setMobile] = useState("");
  const [email, setEmail] = useState("");
  const [serviceCategory, setServiceCategory] = useState<string>("");
  const [specificService, setSpecificService] = useState<string>("");
  const [quantity, setQuantity] = useState("");
  const [message, setMessage] = useState("");

  const [errors, setErrors] = useState<QuoteFormErrors>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<{
    type: "success" | "error";
    text: string;
    timestamp?: string;
    mailtoHref?: string;
    whatsappHref?: string;
  } | null>(null);

  const nameInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (!prefill) return;
    setServiceCategory(prefill.category);
    setSpecificService(prefill.specificService);
    setErrors((prev) => ({ ...prev, serviceCategory: undefined }));
    setSubmitStatus(null);

    const timer = setTimeout(() => {
      nameInputRef.current?.focus({ preventScroll: true });
    }, 450);
    return () => clearTimeout(timer);
  }, [prefill]);

  const availableSpecificServices =
    serviceCategory && serviceCategory in SERVICE_OPTIONS_BY_CATEGORY
      ? SERVICE_OPTIONS_BY_CATEGORY[serviceCategory as QuoteCategory]
      : [
          ...BUSINESS_CONFIG.printingServices.map((s) => s.title),
          ...BUSINESS_CONFIG.insuranceServices.map((s) => s.title),
          "Other / General Enquiry",
        ];

  const handleCategoryChange = (value: string) => {
    setServiceCategory(value);
    setErrors((prev) => ({ ...prev, serviceCategory: undefined }));
    if (value && value in SERVICE_OPTIONS_BY_CATEGORY) {
      const options = SERVICE_OPTIONS_BY_CATEGORY[value as QuoteCategory];
      if (!options.includes(specificService)) {
        setSpecificService(options[0] ?? "");
      }
    } else {
      setSpecificService("");
    }
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (isSubmitting) return;

    setSubmitStatus(null);
    const validation = validateQuoteInput({
      fullName,
      mobile,
      email,
      serviceCategory,
      specificService,
      quantity,
      message,
    });

    if (!validation.valid) {
      setErrors(validation.errors);
      return;
    }

    setErrors({});
    setIsSubmitting(true);

    try {
      const response = await fetch("/api/quote", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(validation.sanitized),
      });

      const data = await response.json();

      if (!response.ok || !data.success) {
        if (data.errors) {
          setErrors(data.errors);
        }

        // If server lacks SMTP credentials (e.g. fresh Vercel/Netlify deploy),
        // attempt direct browser delivery via FormSubmit before falling back.
        if (
          data.code === "EMAIL_NOT_CONFIGURED" ||
          data.code === "EMAIL_ACTIVATION_PENDING"
        ) {
          try {
            const fsRes = await fetch(
              `https://formsubmit.co/ajax/${encodeURIComponent(
                BUSINESS_CONFIG.contact.email
              )}`,
              {
                method: "POST",
                headers: {
                  "Content-Type": "application/json",
                  Accept: "application/json",
                },
                body: JSON.stringify({
                  _subject: `[Quote Request] ${validation.sanitized.serviceCategory} - ${validation.sanitized.specificService} (${validation.sanitized.fullName})`,
                  _template: "table",
                  ...(validation.sanitized.email
                    ? { _replyto: validation.sanitized.email }
                    : {}),
                  "Customer Name": validation.sanitized.fullName,
                  "Mobile Number": `+91 ${validation.sanitized.mobile}`,
                  "Email Address":
                    validation.sanitized.email || "Not provided",
                  "Service Category": validation.sanitized.serviceCategory,
                  "Specific Service": validation.sanitized.specificService,
                  Quantity:
                    validation.sanitized.quantity || "Not specified",
                  "Requirements / Message": validation.sanitized.message,
                }),
              }
            );
            const fsData = await fsRes.json().catch(() => ({}));
            if (fsData.success === true || fsData.success === "true") {
              setSubmitStatus({
                type: "success",
                text: "Thank you! Your quotation request has been sent to Kokila Printers. We will contact you shortly.",
              });
              setFullName("");
              setMobile("");
              setEmail("");
              setServiceCategory("");
              setSpecificService("");
              setQuantity("");
              setMessage("");
              return;
            }
            if (
              typeof fsData.message === "string" &&
              fsData.message.toLowerCase().includes("activation")
            ) {
              data.message = `One-time email activation required: open ${BUSINESS_CONFIG.contact.email} and click the "Activate Form" link from FormSubmit (or add SMTP_PASS in your hosting Environment Variables).`;
            }
          } catch {
            // Fall through to pre-filled Email / WhatsApp fallback buttons
          }
        }

        const summaryLines = [
          `Name: ${validation.sanitized.fullName}`,
          `Mobile: +91 ${validation.sanitized.mobile}`,
          `Email: ${validation.sanitized.email || "Not provided"}`,
          `Category: ${validation.sanitized.serviceCategory}`,
          `Service: ${validation.sanitized.specificService}`,
          `Quantity: ${validation.sanitized.quantity || "Not specified"}`,
          `Requirements: ${validation.sanitized.message}`,
        ].join("\n");

        const mailSubject = `Quote Request: ${validation.sanitized.specificService} (${validation.sanitized.fullName})`;
        const mailtoHref = `mailto:${BUSINESS_CONFIG.contact.email}?subject=${encodeURIComponent(
          mailSubject
        )}&body=${encodeURIComponent(summaryLines)}`;
        const whatsappHref = `https://wa.me/${BUSINESS_CONFIG.contact.whatsappNumber}?text=${encodeURIComponent(
          `Hello Kokila Printers, Quote Request:\n${summaryLines}`
        )}`;

        setSubmitStatus({
          type: "error",
          text:
            data.message ||
            "Unable to submit your quotation request. Please try again or call us directly.",
          mailtoHref,
          whatsappHref,
        });
        return;
      }

      setSubmitStatus({
        type: "success",
        text: data.message,
        timestamp: data.submittedAt,
      });

      setFullName("");
      setMobile("");
      setEmail("");
      setServiceCategory("");
      setSpecificService("");
      setQuantity("");
      setMessage("");
    } catch {
      setSubmitStatus({
        type: "error",
        text: "Network error while sending your quote request. Please check your connection or call +91 99761 58371.",
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section id="contact" className="bg-white py-16 sm:py-24">
      <div className="mx-auto max-w-[1200px] px-5 sm:px-8">
        <div className="grid gap-12 lg:grid-cols-12 lg:items-start">
          {/* Left Column: Address, Phone, Email, Hours & Map */}
          <div className="reveal lg:col-span-5">
            <p className="inline-flex items-center gap-2.5 text-[11px] font-semibold tracking-[0.18em] text-[#99804E] uppercase">
              <span className="h-[2px] w-5 bg-[#B49A68]" aria-hidden="true" />
              Contact &amp; Location
            </p>
            <h2 className="mt-3 font-serif text-3xl font-bold tracking-tight text-[#17283D] sm:text-4xl">
              Get in Touch
            </h2>
            <p className="mt-4 text-[15px] leading-relaxed text-[#5A5A5A]">
              Visit our press and insurance desk in Kottaipattinam, or send your specifications directly using the quotation form.
            </p>

            <dl className="mt-8 divide-y divide-[#E8E5DF] border-t border-b border-[#E8E5DF] text-[14.5px]">
              <div className="flex items-start gap-3.5 py-4">
                <MapPin
                  className="mt-0.5 h-4.5 w-4.5 shrink-0 text-[#B49A68]"
                  strokeWidth={1.75}
                  aria-hidden="true"
                />
                <div>
                  <dt className="text-[11.5px] font-semibold tracking-[0.12em] text-[#17283D] uppercase">
                    Address
                  </dt>
                  <dd className="mt-1 leading-relaxed text-[#292929]">
                    <span className="block font-semibold text-[#17283D]">
                      {BUSINESS_CONFIG.name}
                    </span>
                    {BUSINESS_CONFIG.contact.addressLines.map((line) => (
                      <span key={line} className="block text-[#5A5A5A]">
                        {line}
                      </span>
                    ))}
                  </dd>
                </div>
              </div>

              <div className="flex items-start gap-3.5 py-4">
                <Phone
                  className="mt-0.5 h-4.5 w-4.5 shrink-0 text-[#B49A68]"
                  strokeWidth={1.75}
                  aria-hidden="true"
                />
                <div>
                  <dt className="text-[11.5px] font-semibold tracking-[0.12em] text-[#17283D] uppercase">
                    Phone
                  </dt>
                  <dd className="mt-1">
                    <a
                      href={BUSINESS_CONFIG.contact.phoneHref}
                      className="font-medium text-[#292929] transition-colors hover:text-[#99804E]"
                    >
                      {BUSINESS_CONFIG.contact.phoneDisplay}
                    </a>
                  </dd>
                </div>
              </div>

              <div className="flex items-start gap-3.5 py-4">
                <Mail
                  className="mt-0.5 h-4.5 w-4.5 shrink-0 text-[#B49A68]"
                  strokeWidth={1.75}
                  aria-hidden="true"
                />
                <div>
                  <dt className="text-[11.5px] font-semibold tracking-[0.12em] text-[#17283D] uppercase">
                    Email
                  </dt>
                  <dd className="mt-1 break-all">
                    <a
                      href={BUSINESS_CONFIG.contact.emailHref}
                      className="font-medium text-[#292929] transition-colors hover:text-[#99804E]"
                    >
                      {BUSINESS_CONFIG.contact.email}
                    </a>
                  </dd>
                </div>
              </div>

              <div className="flex items-start gap-3.5 py-4">
                <Clock
                  className="mt-0.5 h-4.5 w-4.5 shrink-0 text-[#B49A68]"
                  strokeWidth={1.75}
                  aria-hidden="true"
                />
                <div>
                  <dt className="text-[11.5px] font-semibold tracking-[0.12em] text-[#17283D] uppercase">
                    Business Hours
                  </dt>
                  <dd className="mt-1 space-y-0.5 text-[#5A5A5A]">
                    {BUSINESS_CONFIG.contact.hours.map((row) => (
                      <div key={row.days}>
                        <span className="font-medium text-[#292929]">
                          {row.days}:
                        </span>{" "}
                        {row.time}
                      </div>
                    ))}
                  </dd>
                </div>
              </div>
            </dl>

            <div className="mt-6 flex flex-wrap gap-3">
              <a
                href={BUSINESS_CONFIG.contact.phoneHref}
                className="inline-flex items-center gap-2 bg-[#17283D] px-4 py-2.5 text-[13px] font-semibold text-white transition-colors hover:bg-[#101D2D]"
              >
                <Phone className="h-3.5 w-3.5" aria-hidden="true" />
                Call Now
              </a>

              <a
                href={BUSINESS_CONFIG.contact.whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 border border-[#17283D] bg-white px-4 py-2.5 text-[13px] font-semibold text-[#17283D] transition-colors hover:bg-[#17283D] hover:text-white"
              >
                <MessageCircle className="h-3.5 w-3.5" aria-hidden="true" />
                WhatsApp
              </a>

              <a
                href={BUSINESS_CONFIG.contact.emailHref}
                className="inline-flex items-center gap-2 border border-[#E8E5DF] bg-white px-4 py-2.5 text-[13px] font-semibold text-[#292929] transition-colors hover:border-[#17283D]"
              >
                <Mail className="h-3.5 w-3.5" aria-hidden="true" />
                Email
              </a>
            </div>

            <div className="mt-8 overflow-hidden border border-[#E8E5DF] bg-[#FAF9F6]">
              <div className="flex items-center justify-between border-b border-[#E8E5DF] px-4 py-2.5 text-[12px]">
                <span className="font-semibold text-[#17283D]">
                  Kottaipattinam Map
                </span>
                <a
                  href={BUSINESS_CONFIG.contact.mapsDirectUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 font-semibold text-[#99804E] hover:text-[#17283D]"
                >
                  Open in Google Maps
                  <ExternalLink className="h-3 w-3" aria-hidden="true" />
                </a>
              </div>
              <div className="h-[220px] w-full">
                <iframe
                  title="Kokila Printers Kottaipattinam Location Map"
                  src={BUSINESS_CONFIG.contact.mapsEmbedUrl}
                  className="h-full w-full border-0"
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  allowFullScreen
                />
              </div>
            </div>
          </div>

          {/* Right Column: Quotation Form */}
          <div id="quote" className="reveal lg:col-span-7">
            <form
              onSubmit={handleSubmit}
              noValidate
              className="border border-[#E8E5DF] bg-[#FAF9F6] p-6 sm:p-9"
            >
              <div className="border-b border-[#E8E5DF] pb-5">
                <p className="text-[11px] font-semibold tracking-[0.18em] text-[#99804E] uppercase">
                  Quotation Request
                </p>
                <h3 className="mt-1.5 font-serif text-2xl font-bold text-[#17283D] sm:text-[28px]">
                  Request a Free Quote
                </h3>
                <p className="mt-1.5 text-[14px] text-[#5A5A5A]">
                  Enquiries are delivered directly to{" "}
                  <span className="font-medium text-[#292929]">
                    {BUSINESS_CONFIG.contact.email}
                  </span>
                  .
                </p>
              </div>

              {submitStatus && (
                <div
                  role={submitStatus.type === "success" ? "status" : "alert"}
                  className={`mt-6 flex items-start gap-3 border p-4 text-sm ${
                    submitStatus.type === "success"
                      ? "border-emerald-300 bg-emerald-50 text-emerald-950"
                      : "border-red-300 bg-red-50 text-red-950"
                  }`}
                >
                  {submitStatus.type === "success" ? (
                    <CheckCircle2
                      className="mt-0.5 h-5 w-5 shrink-0 text-emerald-700"
                      aria-hidden="true"
                    />
                  ) : (
                    <AlertCircle
                      className="mt-0.5 h-5 w-5 shrink-0 text-red-700"
                      aria-hidden="true"
                    />
                  )}
                  <div>
                    <p className="font-semibold">{submitStatus.text}</p>
                    {submitStatus.timestamp && (
                      <p className="mt-1 text-xs opacity-80">
                        Submitted on {submitStatus.timestamp} (IST)
                      </p>
                    )}
                    {submitStatus.type === "error" &&
                      (submitStatus.mailtoHref || submitStatus.whatsappHref) && (
                        <div className="mt-3 flex flex-wrap gap-2.5">
                          {submitStatus.mailtoHref && (
                            <a
                              href={submitStatus.mailtoHref}
                              className="inline-flex items-center gap-1.5 border border-[#17283D] bg-white px-3 py-1.5 text-xs font-semibold text-[#17283D] transition-colors hover:bg-[#17283D] hover:text-white"
                            >
                              <Mail className="h-3.5 w-3.5" aria-hidden="true" />
                              Send via Email App
                            </a>
                          )}
                          {submitStatus.whatsappHref && (
                            <a
                              href={submitStatus.whatsappHref}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex items-center gap-1.5 bg-[#17283D] px-3 py-1.5 text-xs font-semibold text-white transition-colors hover:bg-[#101D2D]"
                            >
                              <MessageCircle
                                className="h-3.5 w-3.5"
                                aria-hidden="true"
                              />
                              Send via WhatsApp
                            </a>
                          )}
                        </div>
                      )}
                  </div>
                </div>
              )}

              <div className="mt-6 grid gap-5 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="quote-fullName"
                    className="block text-[13px] font-semibold text-[#17283D]"
                  >
                    Full Name <span className="text-red-700">*</span>
                  </label>
                  <input
                    ref={nameInputRef}
                    id="quote-fullName"
                    name="fullName"
                    type="text"
                    required
                    value={fullName}
                    onChange={(e) => {
                      setFullName(e.target.value);
                      if (errors.fullName) {
                        setErrors((prev) => ({ ...prev, fullName: undefined }));
                      }
                    }}
                    placeholder="e.g., Karthikeyan S"
                    aria-invalid={Boolean(errors.fullName)}
                    aria-describedby={
                      errors.fullName ? "quote-fullName-error" : undefined
                    }
                    className={`mt-1.5 w-full border bg-white px-3.5 py-2.5 text-[14px] text-[#292929] transition-colors focus:outline-none ${
                      errors.fullName
                        ? "border-red-600 focus:border-red-700"
                        : "border-[#DDD9D0] focus:border-[#17283D]"
                    }`}
                  />
                  {errors.fullName && (
                    <p
                      id="quote-fullName-error"
                      className="mt-1.5 text-xs font-medium text-red-700"
                    >
                      {errors.fullName}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="quote-mobile"
                    className="block text-[13px] font-semibold text-[#17283D]"
                  >
                    Mobile Number <span className="text-red-700">*</span>
                  </label>
                  <input
                    id="quote-mobile"
                    name="mobile"
                    type="tel"
                    inputMode="numeric"
                    required
                    value={mobile}
                    onChange={(e) => {
                      setMobile(e.target.value);
                      if (errors.mobile) {
                        setErrors((prev) => ({ ...prev, mobile: undefined }));
                      }
                    }}
                    placeholder="10-digit mobile number"
                    aria-invalid={Boolean(errors.mobile)}
                    aria-describedby={
                      errors.mobile ? "quote-mobile-error" : undefined
                    }
                    className={`mt-1.5 w-full border bg-white px-3.5 py-2.5 text-[14px] text-[#292929] transition-colors focus:outline-none ${
                      errors.mobile
                        ? "border-red-600 focus:border-red-700"
                        : "border-[#DDD9D0] focus:border-[#17283D]"
                    }`}
                  />
                  {errors.mobile && (
                    <p
                      id="quote-mobile-error"
                      className="mt-1.5 text-xs font-medium text-red-700"
                    >
                      {errors.mobile}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="quote-email"
                    className="block text-[13px] font-semibold text-[#17283D]"
                  >
                    Email Address{" "}
                    <span className="font-normal text-[#5A5A5A]">(optional)</span>
                  </label>
                  <input
                    id="quote-email"
                    name="email"
                    type="email"
                    value={email}
                    onChange={(e) => {
                      setEmail(e.target.value);
                      if (errors.email) {
                        setErrors((prev) => ({ ...prev, email: undefined }));
                      }
                    }}
                    placeholder="you@example.com"
                    aria-invalid={Boolean(errors.email)}
                    aria-describedby={
                      errors.email ? "quote-email-error" : undefined
                    }
                    className={`mt-1.5 w-full border bg-white px-3.5 py-2.5 text-[14px] text-[#292929] transition-colors focus:outline-none ${
                      errors.email
                        ? "border-red-600 focus:border-red-700"
                        : "border-[#DDD9D0] focus:border-[#17283D]"
                    }`}
                  />
                  {errors.email && (
                    <p
                      id="quote-email-error"
                      className="mt-1.5 text-xs font-medium text-red-700"
                    >
                      {errors.email}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="quote-quantity"
                    className="block text-[13px] font-semibold text-[#17283D]"
                  >
                    Quantity{" "}
                    <span className="font-normal text-[#5A5A5A]">(optional)</span>
                  </label>
                  <input
                    id="quote-quantity"
                    name="quantity"
                    type="text"
                    value={quantity}
                    onChange={(e) => setQuantity(e.target.value)}
                    placeholder="e.g., 500 cards, 10 books"
                    className="mt-1.5 w-full border border-[#DDD9D0] bg-white px-3.5 py-2.5 text-[14px] text-[#292929] transition-colors focus:border-[#17283D] focus:outline-none"
                  />
                </div>

                <div>
                  <label
                    htmlFor="quote-category"
                    className="block text-[13px] font-semibold text-[#17283D]"
                  >
                    Service Category <span className="text-red-700">*</span>
                  </label>
                  <select
                    id="quote-category"
                    name="serviceCategory"
                    required
                    value={serviceCategory}
                    onChange={(e) => handleCategoryChange(e.target.value)}
                    aria-invalid={Boolean(errors.serviceCategory)}
                    aria-describedby={
                      errors.serviceCategory ? "quote-category-error" : undefined
                    }
                    className={`mt-1.5 w-full border bg-white px-3.5 py-2.5 text-[14px] text-[#292929] transition-colors focus:outline-none ${
                      errors.serviceCategory
                        ? "border-red-600 focus:border-red-700"
                        : "border-[#DDD9D0] focus:border-[#17283D]"
                    }`}
                  >
                    <option value="">Select a category</option>
                    {BUSINESS_CONFIG.quoteCategories.map((cat) => (
                      <option key={cat} value={cat}>
                        {cat}
                      </option>
                    ))}
                  </select>
                  {errors.serviceCategory && (
                    <p
                      id="quote-category-error"
                      className="mt-1.5 text-xs font-medium text-red-700"
                    >
                      {errors.serviceCategory}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="quote-specificService"
                    className="block text-[13px] font-semibold text-[#17283D]"
                  >
                    Specific Service
                  </label>
                  <select
                    id="quote-specificService"
                    name="specificService"
                    value={specificService}
                    onChange={(e) => setSpecificService(e.target.value)}
                    className="mt-1.5 w-full border border-[#DDD9D0] bg-white px-3.5 py-2.5 text-[14px] text-[#292929] transition-colors focus:border-[#17283D] focus:outline-none"
                  >
                    <option value="">Select specific service</option>
                    {availableSpecificServices.map((serviceName) => (
                      <option key={serviceName} value={serviceName}>
                        {serviceName}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="sm:col-span-2">
                  <label
                    htmlFor="quote-message"
                    className="block text-[13px] font-semibold text-[#17283D]"
                  >
                    Message / Requirements <span className="text-red-700">*</span>
                  </label>
                  <textarea
                    id="quote-message"
                    name="message"
                    rows={4}
                    required
                    value={message}
                    onChange={(e) => {
                      setMessage(e.target.value);
                      if (errors.message) {
                        setErrors((prev) => ({ ...prev, message: undefined }));
                      }
                    }}
                    placeholder="Describe paper stock, dimensions, event date, or vehicle/policy details..."
                    aria-invalid={Boolean(errors.message)}
                    aria-describedby={
                      errors.message ? "quote-message-error" : undefined
                    }
                    className={`mt-1.5 w-full border bg-white px-3.5 py-2.5 text-[14px] text-[#292929] transition-colors focus:outline-none ${
                      errors.message
                        ? "border-red-600 focus:border-red-700"
                        : "border-[#DDD9D0] focus:border-[#17283D]"
                    }`}
                  />
                  {errors.message && (
                    <p
                      id="quote-message-error"
                      className="mt-1.5 text-xs font-medium text-red-700"
                    >
                      {errors.message}
                    </p>
                  )}
                </div>
              </div>

              <div className="mt-7 flex flex-col gap-4 border-t border-[#E8E5DF] pt-6 sm:flex-row sm:items-center sm:justify-between">
                <p className="text-xs text-[#5A5A5A]">
                  Fields marked <span className="text-red-700">*</span> are required.
                </p>

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="inline-flex cursor-pointer items-center justify-center gap-2 bg-[#17283D] px-7 py-3 text-[13.5px] font-semibold tracking-wide text-white transition-colors hover:bg-[#101D2D] disabled:cursor-not-allowed disabled:opacity-70 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#B49A68]"
                >
                  {isSubmitting ? (
                    <>
                      <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
                      Sending Request...
                    </>
                  ) : (
                    <>
                      <Send className="h-4 w-4" aria-hidden="true" />
                      Submit Quote Request
                    </>
                  )}
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
