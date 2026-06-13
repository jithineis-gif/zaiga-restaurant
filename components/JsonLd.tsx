import { RESTAURANT, SITE_URL } from "@/lib/constants";

export default function JsonLd() {
  const schema = {
    "@context": "https://schema.org",
    "@type": "Restaurant",
    name: RESTAURANT.name,
    description: RESTAURANT.tagline,
    url: SITE_URL,
    telephone: RESTAURANT.phone,
    email: RESTAURANT.email,
    address: {
      "@type": "PostalAddress",
      streetAddress: "42 Flavor Street",
      addressLocality: "London",
      postalCode: "EC1A 1BB",
      addressCountry: "GB",
    },
    servesCuisine: ["Indian", "Chinese", "American"],
    priceRange: "££",
    openingHoursSpecification: [
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday"],
        opens: "12:00",
        closes: "22:00",
      },
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: ["Friday", "Saturday"],
        opens: "12:00",
        closes: "23:00",
      },
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: "Sunday",
        opens: "12:00",
        closes: "21:00",
      },
    ],
    aggregateRating: {
      "@type": "AggregateRating",
      ratingValue: "4.8",
      reviewCount: "324",
    },
    image: `${SITE_URL}/og-image.jpg`,
    sameAs: [
      "https://instagram.com/zaigarestaurant",
      "https://facebook.com/zaigarestaurant",
      "https://tiktok.com/@zaigarestaurant",
    ],
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  );
}
