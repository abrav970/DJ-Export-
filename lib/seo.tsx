import type { Metadata } from "next";
import { company, siteConfig } from "@/data/company";
import type { Product } from "@/data/products";

export const absoluteUrl = (path = "/"): string =>
  new URL(path, siteConfig.url).toString();

/**
 * The share image. Next replaces — it does not merge — a route's `openGraph`
 * and `twitter` objects, so any route that sets its own must carry the image
 * itself. Keeping it here means there is one place to swap it for a wide photo.
 */
export const socialImage = {
  url: "/brand/dj-export-logo.jpg",
  width: 1024,
  height: 1024,
  alt: `${company.name} — ${company.tagline}`,
};

/**
 * Open Graph and Twitter metadata for one route. Without this a page inherits
 * the homepage's title, description and `og:url` from the root layout, so every
 * shared link would be previewed as the homepage.
 */
export const pageSocial = ({
  title,
  description,
  path,
  type = "website",
}: {
  /** Full title as it should appear in a preview, brand suffix included. */
  title: string;
  description: string;
  path: string;
  type?: "website" | "article";
}): Pick<Metadata, "openGraph" | "twitter"> => ({
  openGraph: {
    type,
    locale: siteConfig.locale,
    siteName: company.name,
    url: path,
    title,
    description,
    images: [socialImage],
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
    images: [socialImage.url],
  },
});

/** Organization / exporter schema used site-wide. */
export const organizationJsonLd = () => ({
  "@context": "https://schema.org",
  "@type": "Organization",
  name: company.name,
  url: siteConfig.url,
  logo: absoluteUrl("/brand/dj-export-logo.jpg"),
  description: company.shortDescription,
  slogan: company.tagline,
  email: company.contact.email,
  telephone: company.contact.phone,
  address: {
    "@type": "PostalAddress",
    streetAddress: company.contact.address.line1,
    addressLocality: company.contact.address.line2,
    postalCode: company.contact.address.postalCode,
    addressCountry: "IN",
  },
  areaServed: "Worldwide",
  knowsAbout: ["Coffee export", "Black pepper export", "Cardamom export"],
});

export const productJsonLd = (product: Product) => ({
  "@context": "https://schema.org",
  "@type": "Product",
  name: product.name,
  description: product.description,
  category: product.category,
  countryOfOrigin: "India",
  brand: { "@type": "Brand", name: company.name },
  url: absoluteUrl(`/products/${product.slug}`),
  additionalProperty: product.specifications.map((spec) => ({
    "@type": "PropertyValue",
    name: spec.label,
    value: spec.value,
  })),
});

export const faqJsonLd = (faqs: { question: string; answer: string }[]) => ({
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faqs.map((faq) => ({
    "@type": "Question",
    name: faq.question,
    acceptedAnswer: { "@type": "Answer", text: faq.answer },
  })),
});

export const JsonLd = ({ data }: { data: object }) => (
  <script
    type="application/ld+json"
    // Structured data is generated from our own typed content.
    dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
  />
);
