import { BUSINESS_CONFIG, type QuoteCategory } from "@/config/business";

export interface QuoteFormInput {
  fullName: string;
  mobile: string;
  email?: string;
  serviceCategory: string;
  specificService?: string;
  quantity?: string;
  message: string;
}

export interface QuoteFormErrors {
  fullName?: string;
  mobile?: string;
  email?: string;
  serviceCategory?: string;
  specificService?: string;
  quantity?: string;
  message?: string;
}

export interface ContactFormInput {
  name: string;
  mobile: string;
  email?: string;
  subject: string;
  message: string;
}

export interface ContactFormErrors {
  name?: string;
  mobile?: string;
  email?: string;
  subject?: string;
  message?: string;
}

const VALID_CATEGORIES = new Set<string>(BUSINESS_CONFIG.quoteCategories);

export function normalizeIndianMobile(raw: string): string {
  const digitsOnly = raw.replace(/[\s\-().]/g, "");
  if (digitsOnly.startsWith("+91") && digitsOnly.length === 13) {
    return digitsOnly.slice(3);
  }
  if (digitsOnly.startsWith("91") && digitsOnly.length === 12) {
    return digitsOnly.slice(2);
  }
  if (digitsOnly.startsWith("0") && digitsOnly.length === 11) {
    return digitsOnly.slice(1);
  }
  return digitsOnly;
}

export function isValidIndianMobile(raw: string): boolean {
  const normalized = normalizeIndianMobile(raw);
  return /^[6-9]\d{9}$/.test(normalized);
}

export function isValidEmail(email: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email.trim());
}

export function validateQuoteInput(input: QuoteFormInput): {
  valid: boolean;
  errors: QuoteFormErrors;
  sanitized: {
    fullName: string;
    mobile: string;
    email: string;
    serviceCategory: QuoteCategory;
    specificService: string;
    quantity: string;
    message: string;
  };
} {
  const errors: QuoteFormErrors = {};

  const fullName = (input.fullName || "").trim();
  const mobileNormalized = normalizeIndianMobile((input.mobile || "").trim());
  const email = (input.email || "").trim();
  const serviceCategory = (input.serviceCategory || "").trim();
  const specificService = (input.specificService || "").trim();
  const quantity = (input.quantity || "").trim();
  const message = (input.message || "").trim();

  if (!fullName) {
    errors.fullName = "Full name is required.";
  } else if (fullName.length < 2) {
    errors.fullName = "Please enter at least 2 characters for your full name.";
  }

  if (!input.mobile || !input.mobile.trim()) {
    errors.mobile = "Mobile number is required.";
  } else if (!/^[6-9]\d{9}$/.test(mobileNormalized)) {
    errors.mobile =
      "Please enter a valid 10-digit Indian mobile number (starting with 6–9).";
  }

  if (email && !isValidEmail(email)) {
    errors.email = "Please enter a valid email address.";
  }

  if (!serviceCategory || !VALID_CATEGORIES.has(serviceCategory)) {
    errors.serviceCategory = "Please select a valid service category.";
  }

  if (!message) {
    errors.message = "Please enter your requirements or message.";
  } else if (message.length < 5) {
    errors.message = "Please share a few more details (at least 5 characters).";
  }

  return {
    valid: Object.keys(errors).length === 0,
    errors,
    sanitized: {
      fullName,
      mobile: mobileNormalized,
      email,
      serviceCategory: (VALID_CATEGORIES.has(serviceCategory)
        ? serviceCategory
        : "Other") as QuoteCategory,
      specificService: specificService || "General Enquiry",
      quantity,
      message,
    },
  };
}

export function validateContactInput(input: ContactFormInput): {
  valid: boolean;
  errors: ContactFormErrors;
  sanitized: {
    name: string;
    mobile: string;
    email: string;
    subject: string;
    message: string;
  };
} {
  const errors: ContactFormErrors = {};

  const name = (input.name || "").trim();
  const mobileNormalized = normalizeIndianMobile((input.mobile || "").trim());
  const email = (input.email || "").trim();
  const subject = (input.subject || "").trim();
  const message = (input.message || "").trim();

  if (!name || name.length < 2) {
    errors.name = "Please enter your name.";
  }

  if (!input.mobile || !input.mobile.trim()) {
    errors.mobile = "Mobile number is required.";
  } else if (!/^[6-9]\d{9}$/.test(mobileNormalized)) {
    errors.mobile = "Please enter a valid 10-digit Indian mobile number.";
  }

  if (email && !isValidEmail(email)) {
    errors.email = "Please enter a valid email address.";
  }

  if (!subject || subject.length < 3) {
    errors.subject = "Please enter a brief subject.";
  }

  if (!message || message.length < 5) {
    errors.message = "Please enter your message.";
  }

  return {
    valid: Object.keys(errors).length === 0,
    errors,
    sanitized: {
      name,
      mobile: mobileNormalized,
      email,
      subject,
      message,
    },
  };
}
