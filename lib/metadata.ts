import { Metadata } from "next";
import { SITE_URL, RESTAURANT } from "./constants";

interface PageMetadataProps {
  title: string;
  description: string;
  path?: string;
  image?: string;
}

export function createMetadata({
  title,
  description,
  path = "",
  image = "/og-image.jpg",
}: PageMetadataProps): Metadata {
  const url = `${SITE_URL}${path}`;

  return {
    title: `${title} | ${RESTAURANT.name}`,
    description,
    metadataBase: new URL(SITE_URL),
    alternates: { canonical: url },
    openGraph: {
      title: `${title} | ${RESTAURANT.name}`,
      description,
      url,
      siteName: RESTAURANT.name,
      images: [{ url: image, width: 1200, height: 630, alt: RESTAURANT.name }],
      locale: "en_GB",
      type: "website",
    },
    twitter: {
      card: "summary_large_image",
      title: `${title} | ${RESTAURANT.name}`,
      description,
      images: [image],
    },
    robots: {
      index: true,
      follow: true,
    },
  };
}
