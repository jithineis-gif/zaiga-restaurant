export const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL || "https://zaiga-restaurant.com";

export const RESTAURANT = {
  name: "Zaiga Restaurant",
  tagline: "Three Cuisines. One Craving.",
  address: "42 Flavor Street, London, EC1A 1BB",
  phone: process.env.NEXT_PUBLIC_RESTAURANT_PHONE || "+44 1234 567890",
  email: process.env.NEXT_PUBLIC_RESTAURANT_EMAIL || "hello@zaiga-restaurant.com",
  whatsapp: process.env.NEXT_PUBLIC_RESTAURANT_WHATSAPP || "441234567890",
};

export const OPENING_HOURS = [
  { days: "Monday – Thursday", hours: "12pm – 10pm" },
  { days: "Friday – Saturday", hours: "12pm – 11pm" },
  { days: "Sunday", hours: "12pm – 9pm" },
];

export const NAV_LINKS = [
  { href: "/", label: "Home" },
  { href: "/menu", label: "Menu" },
  { href: "/reservations", label: "Reservations" },
  { href: "/about", label: "About" },
  { href: "/events", label: "Events" },
  { href: "/gallery", label: "Gallery" },
  { href: "/contact", label: "Contact" },
];

export const CUISINE_COLORS = {
  indian: { primary: "#E8560A", glow: "shadow-glow-saffron", label: "Indian" },
  chinese: { primary: "#C0392B", glow: "shadow-glow-crimson", label: "Chinese" },
  burgers: { primary: "#F0A500", glow: "shadow-glow-mustard", label: "Burgers" },
} as const;
