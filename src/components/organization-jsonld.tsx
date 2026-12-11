import { company, contact } from "@/lib/content/company";

const siteUrl = import.meta.env.VITE_SITE_URL ?? "https://www.example.com";

export function OrganizationJsonLd() {
  const data = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: company.legalName,
    alternateName: company.name,
    url: siteUrl,
    foundingDate: String(company.founded),
    slogan: company.tagline,
    description:
      "Tachyon IFSC invests by rules that are written in advance and stay the same. Capital protection comes before chasing a bigger gain.",
    email: contact.email,
    telephone: contact.phone,
    areaServed: "IN",
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
    />
  );
}
