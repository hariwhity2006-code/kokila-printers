export interface ServiceItem {
  id: string;
  title: string;
  shortTitle: string;
  description: string;
  image: string;
  imageAlt: string;
  category:
    | "Printing Services"
    | "Vehicle Insurance"
    | "Health Insurance"
    | "Accident Insurance";
}

export interface SocialLinkItem {
  id: string;
  label: string;
  href: string;
  platform: "whatsapp" | "facebook" | "instagram" | "maps" | "email";
}

export const BUSINESS_CONFIG = {
  name: "KOKILA PRINTERS",
  displayName: "Kokila Printers",
  tagline: "Every Detail Printed with Purpose.",
  subBrand: "United India Insurance",
  locationShort: "Kottaipattinam, Tamil Nadu",

  // Central Contact Details (Update here to reflect across Header, Contact, and Footer)
  contact: {
    phoneRaw: "9976158371",
    phoneDisplay: "+91 99761 58371",
    phoneHref: "tel:+919976158371",
    whatsappNumber: "919976158371",
    whatsappMessage:
      "Hello Kokila Printers, I would like to enquire about your printing / insurance services.",
    get whatsappHref() {
      return `https://wa.me/${this.whatsappNumber}?text=${encodeURIComponent(
        this.whatsappMessage
      )}`;
    },
    email: "kokilaprinterskpm@gmail.com",
    emailHref: "mailto:kokilaprinterskpm@gmail.com",
    addressLines: [
      "Avudaiyar Kovil Road,",
      "Near ICICI Bank,",
      "Kottaipattinam,",
      "Tamil Nadu – 614619, India.",
    ],
    fullAddress:
      "Avudaiyar Kovil Road, Near ICICI Bank, Kottaipattinam, Tamil Nadu – 614619, India.",
    hours: [
      { days: "Monday – Saturday", time: "9:00 AM – 8:30 PM" },
      { days: "Sunday", time: "By Appointment / Call" },
    ],
    mapsQuery:
      "Kokila Printers, Avudaiyar Kovil Road, Near ICICI Bank, Kottaipattinam, Tamil Nadu 614619, India",
    get mapsEmbedUrl() {
      return `https://maps.google.com/maps?q=${encodeURIComponent(
        this.mapsQuery
      )}&t=&z=16&ie=UTF8&iwloc=&output=embed`;
    },
    get mapsDirectUrl() {
      return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
        this.mapsQuery
      )}`;
    },
  },

  // Editable Social Links — leave href as "" to hide unused profiles, or add your full URL.
  socialLinks: [
    {
      id: "whatsapp",
      label: "WhatsApp",
      href: "https://wa.me/919976158371",
      platform: "whatsapp",
    },
    {
      id: "maps",
      label: "Google Maps",
      href: "https://www.google.com/maps/search/?api=1&query=Kokila+Printers+Avudaiyar+Kovil+Road+Kottaipattinam+Tamil+Nadu+614619",
      platform: "maps",
    },
    {
      id: "email",
      label: "Email",
      href: "mailto:kokilaprinterskpm@gmail.com",
      platform: "email",
    },
    {
      id: "facebook",
      label: "Facebook",
      href: "",
      platform: "facebook",
    },
    {
      id: "instagram",
      label: "Instagram",
      href: "",
      platform: "instagram",
    },
  ] as SocialLinkItem[],

  navigation: [
    { id: "home", label: "Home", href: "#home" },
    { id: "about", label: "About", href: "#about" },
    { id: "services", label: "Services", href: "#services" },
    { id: "insurance", label: "Insurance", href: "#insurance" },
    { id: "contact", label: "Contact", href: "#contact" },
  ],

  hero: {
    eyebrow: "KOTTAIPATTINAM | PRINTING & INSURANCE",
    heading: "Every Detail Printed with Purpose.",
    description:
      "From meaningful wedding invitations to professional business stationery, we bring your ideas to print with care and precision.",
    mainImage: "/images/hero-printing.jpg",
    mainImageAlt:
      "Kokila Printers commercial press workspace with printed wedding invitations, visiting cards, and paper swatches",
    insetPrimaryImage: "/images/service-wedding-invitation.jpg",
    insetPrimaryAlt: "Gold-foiled traditional Indian wedding invitation cards",
    insetSecondaryImage: "/images/visiting-cards-luxury.jpg",
    insetSecondaryAlt: "Heavyweight navy and ivory visiting cards with gold foil detailing",
    credibilityItems: [
      "26+ Years of Experience",
      "Commercial & Custom Print",
      "United India Insurance Desk",
    ],
  },

  trustStrip: [
    {
      title: "26 Years of Business Experience",
      detail: "Trusted local printing press in Kottaipattinam",
    },
    {
      title: "Printing Solutions",
      detail: "Invitations, stationery, bill books & binding",
    },
    {
      title: "Insurance Assistance",
      detail: "United India motor, commercial & family policies",
    },
    {
      title: "Customer-focused Service",
      detail: "Careful proofing, clear pricing & reliable delivery",
    },
  ],

  about: {
    eyebrow: "ABOUT KOKILA PRINTERS",
    heading: "Craftsmanship in Print, Dependability in Service.",
    description:
      "Kokila Printers is committed to delivering quality printing solutions and reliable insurance services. We provide professional printing services for personal, business, and special occasions. With a focus on quality, customer satisfaction, and dependable service, we aim to meet every customer's needs.",
    image: "/images/about-shop.jpg",
    imageAlt:
      "Kokila Printers commercial printing press studio and customer counter in Kottaipattinam",
    imageCaption:
      "Kokila Printers studio and customer desk — Avudaiyar Kovil Road, Kottaipattinam",
    pillars: [
      {
        title: "Our Approach to Quality",
        description:
          "Every invitation, commercial bill book, and bound volume undergoes attentive layout proofing, color verification, and durable paper selection.",
      },
      {
        title: "Experience & Reliability",
        description:
          "Serving Kottaipattinam families, students, and businesses for 26 years with consistent print standards and approachable United India Insurance assistance.",
      },
    ],
  },

  printingServices: [
    {
      id: "wedding-invitation",
      title: "Wedding Invitations",
      shortTitle: "Wedding Invitations",
      description:
        "Traditional and contemporary Indian wedding invitations crafted on textured stocks with fine gold foil detailing and matching envelopes.",
      image: "/images/service-wedding-invitation.jpg",
      imageAlt: "Traditional and modern cream-and-gold Indian wedding invitation cards",
      category: "Printing Services",
    },
    {
      id: "visiting-cards",
      title: "Visiting Cards",
      shortTitle: "Visiting Cards",
      description:
        "Crisp business cards printed on heavyweight matte or textured card stock with balanced typography for lasting business impressions.",
      image: "/images/visiting-cards-luxury.jpg",
      imageAlt: "Stacked heavyweight navy and ivory business visiting cards with gold foil borders",
      category: "Printing Services",
    },
    {
      id: "multicolor-invitations",
      title: "Multicolor Invitations",
      shortTitle: "Multicolor Invitations",
      description:
        "Vibrant multicolor invitation printing with custom layouts for housewarmings, naming ceremonies, and festive family celebrations.",
      image: "/images/service-multicolor-invitations.jpg",
      imageAlt: "Colorful multicolor celebration invitation cards with matching envelopes",
      category: "Printing Services",
    },
    {
      id: "bill-books",
      title: "Bill Books",
      shortTitle: "Bill Books",
      description:
        "Customized commercial bill books, GST tax invoices, and numbered carbonless receipt books bound and perforated to order.",
      image: "/images/service-bill-books.jpg",
      imageAlt: "Stacked commercial invoice and carbonless receipt bill books",
      category: "Printing Services",
    },
    {
      id: "spiral-binding",
      title: "Spiral Binding",
      shortTitle: "Spiral Binding",
      description:
        "Clean wire and coil spiral binding for academic project reports, office manuals, and business presentations.",
      image: "/images/service-spiral-binding.jpg",
      imageAlt: "Clean spiral-bound document opened flat on a desk",
      category: "Printing Services",
    },
    {
      id: "book-binding",
      title: "Book Binding",
      shortTitle: "Book Binding",
      description:
        "Durable hardcover book binding tailored for university dissertations, theses, ledgers, and archival records.",
      image: "/images/service-book-binding.jpg",
      imageAlt: "Stacks of hardcover bound books with stitched spines",
      category: "Printing Services",
    },
    {
      id: "xerox-services",
      title: "Xerox Services",
      shortTitle: "Xerox Services",
      description:
        "Fast, clear black-and-white and color photocopying, document scanning, and everyday office printouts.",
      image: "/images/service-xerox-services.jpg",
      imageAlt: "Commercial office photocopy machine in active operation",
      category: "Printing Services",
    },
  ] as ServiceItem[],

  specialInvitationFeature: {
    eyebrow: "CUSTOM INVITATION STUDIO",
    heading: "Make Every Occasion Memorable.",
    description:
      "Celebrate life's milestones with thoughtfully composed invitations. From classic South Indian ceremonial motifs to clean modern layouts, we assist with Tamil and English typesetting, paper selection, and custom finishing.",
    primaryImage: "/images/service-wedding-invitation.jpg",
    primaryAlt: "Luxury cream-and-gold embossed Indian wedding invitation suite",
    secondaryImage: "/images/service-multicolor-invitations.jpg",
    secondaryAlt: "Vibrant multicolor festive invitation stationery collection",
  },

  insuranceServices: [
    {
      id: "car-insurance",
      title: "Car Insurance",
      shortTitle: "Car Insurance",
      description:
        "Comprehensive and third-party motor protection for private cars with prompt policy issuance and renewal support.",
      image: "/images/insurance-car.jpg",
      imageAlt: "Modern sedan car parked on a coastal road",
      category: "Vehicle Insurance",
    },
    {
      id: "bike-scooter-insurance",
      title: "Bike / Scooter Insurance",
      shortTitle: "Bike / Scooter Insurance",
      description:
        "Dependable two-wheeler policies covering motorcycles and scooters against road accidents, theft, and liability.",
      image: "/images/insurance-bike.jpg",
      imageAlt: "Motorcycle riding cleanly along a paved street",
      category: "Vehicle Insurance",
    },
    {
      id: "auto-insurance",
      title: "Auto Insurance",
      shortTitle: "Auto Insurance",
      description:
        "Commercial passenger and goods three-wheeler auto rickshaw insurance keeping daily transport operations protected.",
      image: "/images/insurance-auto.jpg",
      imageAlt: "Indian three-wheeler yellow-and-black auto rickshaw",
      category: "Vehicle Insurance",
    },
    {
      id: "jcb-insurance",
      title: "JCB Insurance",
      shortTitle: "JCB Insurance",
      description:
        "Dedicated machinery and earthmover coverage for JCBs, excavators, and heavy construction equipment.",
      image: "/images/insurance-jcb.jpg",
      imageAlt: "Yellow construction JCB backhoe excavator at a work site",
      category: "Vehicle Insurance",
    },
    {
      id: "bus-van-insurance",
      title: "Bus / Van Insurance",
      shortTitle: "Bus / Van Insurance",
      description:
        "Commercial passenger carrier insurance for school vans, tourist coaches, and fleet transport operators.",
      image: "/images/insurance-bus-van.jpg",
      imageAlt: "Indian highway passenger coach bus",
      category: "Vehicle Insurance",
    },
    {
      id: "family-health-insurance",
      title: "Family Health Insurance",
      shortTitle: "Family Health Insurance",
      description:
        "Cashless hospitalization and family floater health coverage designed to protect your household against medical expenses.",
      image: "/images/insurance-family-health.jpg",
      imageAlt: "Smiling parents with their young child representing family health cover",
      category: "Health Insurance",
    },
    {
      id: "personal-accident-insurance",
      title: "Accident Insurance",
      shortTitle: "Personal Accident Insurance",
      description:
        "Financial protection for individuals and families against accidental injury, disability, and unexpected emergencies.",
      image: "/images/insurance-personal-accident.jpg",
      imageAlt: "Parent holding child's hand representing personal accident protection",
      category: "Accident Insurance",
    },
  ] as ServiceItem[],

  insuranceDisclaimer:
    "Insurance coverage, terms, conditions, and premiums are subject to the insurer's policy and approval.",

  whyChooseUs: [
    {
      id: "quality-focused",
      title: "Quality-focused printing",
      description:
        "Consistent color fidelity, durable papers, and clean binding finished with care.",
    },
    {
      id: "experienced-service",
      title: "Experienced service",
      description:
        "26 years of practical printing know-how and local policy documentation experience.",
    },
    {
      id: "reliable-assistance",
      title: "Reliable assistance",
      description:
        "Prompt turnaround on print schedules and timely reminders for vehicle and health renewals.",
    },
    {
      id: "customer-satisfaction",
      title: "Customer satisfaction",
      description:
        "Personal attention to design proofs, transparent quotes, and dependable follow-through.",
    },
  ],

  quoteCategories: [
    "Printing Services",
    "Vehicle Insurance",
    "Health Insurance",
    "Accident Insurance",
    "Other",
  ] as const,

  copyright: "© 2026 Kokila Printers. All Rights Reserved.",
} as const;

export type QuoteCategory = (typeof BUSINESS_CONFIG.quoteCategories)[number];
