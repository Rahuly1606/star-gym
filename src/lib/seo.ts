import type { Metadata } from "next";
import { site } from "@/data/site";
import { images } from "@/data/images";

type PageSeo = {
  title: string;
  description: string;
  path: string;
  /** Optional share image; defaults to the hero photograph. */
  image?: string;
};

const ogImage = images.heroFeature.src;

export function pageMetadata({ title, description, path, image }: PageSeo): Metadata {
  const url = `${site.url}${path === "/" ? "" : path}`;
  const fullTitle = path === "/" ? title : `${title} — ${site.name}`;
  const share = image ?? ogImage;

  return {
    title: fullTitle,
    description,
    alternates: { canonical: url },
    openGraph: {
      title: fullTitle,
      description,
      url,
      siteName: site.name,
      locale: "en_IN",
      type: "website",
      images: [{ url: share, width: 1200, height: 630, alt: `${site.name} — ${site.category}` }],
    },
    twitter: {
      card: "summary_large_image",
      title: fullTitle,
      description,
      images: [share],
    },
  };
}

/** Verified LocalBusiness structured data — only confirmed facts. */
export function localBusinessJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "HealthAndBeautyBusiness",
    additionalType: "https://schema.org/ExerciseGym",
    name: site.name,
    description: site.description,
    url: site.url,
    telephone: site.phone.tel,
    address: {
      "@type": "PostalAddress",
      streetAddress: site.address.street,
      addressLocality: site.address.locality,
      addressRegion: site.address.region,
      postalCode: site.address.postalCode,
      addressCountry: site.address.country,
    },
    sameAs: [site.socials.instagram, site.socials.facebook],
    aggregateRating: {
      "@type": "AggregateRating",
      ratingValue: site.rating.score,
      reviewCount: site.rating.reviews,
    },
    openingHoursSpecification: [
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"],
        opens: "06:00",
        closes: "11:00",
      },
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"],
        opens: "16:00",
        closes: "21:00",
      },
    ],
  };
}
