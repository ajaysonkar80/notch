import type { Metadata } from "next";
import { site } from "@/config/site";
import { Hero } from "@/components/site/hero";
import { Integrations } from "@/components/site/integrations";
import { Widgets } from "@/components/site/widgets";
import { Tour } from "@/components/site/tour";
import { Themes } from "@/components/site/themes";
import { Segments } from "@/components/site/segments";
import { Privacy } from "@/components/site/privacy";
import { Testimonials } from "@/components/site/testimonials";
import { Pricing } from "@/components/site/pricing";
import { Faq } from "@/components/site/faq";
import { FinalCta } from "@/components/site/final-cta";

export const metadata: Metadata = {
  alternates: { canonical: "/" },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "SoftwareApplication",
  name: site.name,
  applicationCategory: "UtilitiesApplication",
  operatingSystem: "Windows 10, Windows 11",
  description: site.description,
  url: site.url,
  offers: {
    "@type": "Offer",
    price: site.price.amount,
    priceCurrency: site.price.currency,
    priceValidUntil: "2027-12-31",
    availability: "https://schema.org/InStock",
  },
};

export default function HomePage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <Hero />
      <Integrations />
      <Widgets />
      <Tour />
      <Themes />
      <Segments />
      <Privacy />
      <Testimonials />
      <Pricing />
      <Faq />
      <FinalCta />
    </>
  );
}
