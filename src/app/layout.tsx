import type { Metadata } from "next";
import "@fontsource/inter/400.css";
import "@fontsource/inter/500.css";
import "@fontsource/inter/600.css";
import "@fontsource/inter/700.css";
import "@fontsource/playfair-display/600.css";
import "@fontsource/playfair-display/700.css";
import "./globals.css";

export const metadata: Metadata = {
  title:
    "Kokila Printers | Precision Printing & United India Insurance Services – Kottaipattinam",
  description:
    "Kokila Printers in Kottaipattinam, Tamil Nadu offers wedding invitations, visiting cards, bill books, book & spiral binding, multicolor printing, Xerox services, and United India Insurance for cars, bikes, autos, JCBs, buses, and families.",
  icons: {
    icon: "/images/kokila-logo.png",
  },
  keywords: [
    "Kokila Printers",
    "Kottaipattinam printing press",
    "wedding invitation printing Kottaipattinam",
    "visiting cards",
    "bill books",
    "book binding",
    "United India Insurance Kottaipattinam",
    "vehicle insurance Tamil Nadu",
  ],
  openGraph: {
    title: "Kokila Printers – Every Detail Printed with Purpose.",
    description:
      "Professional printing solutions and reliable United India Insurance assistance in Kottaipattinam, Tamil Nadu.",
    type: "website",
    locale: "en_IN",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className="antialiased selection:bg-[#f6f1e6] selection:text-[#14243A]">
        {children}
      </body>
    </html>
  );
}
