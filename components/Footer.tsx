"use client";

import Link from "next/link";
import { Instagram, Facebook } from "lucide-react";
import Logo from "./Logo";
import NewsletterForm from "./NewsletterForm";
import { RESTAURANT, OPENING_HOURS } from "@/lib/constants";

const cuisineLinks = [
  { href: "/menu?category=indian", label: "Indian Menu" },
  { href: "/menu?category=chinese", label: "Chinese Menu" },
  { href: "/menu?category=burgers", label: "Burger Menu" },
];

const quickLinks = [
  { href: "/about", label: "About Us" },
  { href: "/events", label: "Events" },
  { href: "/gallery", label: "Gallery" },
  { href: "/contact", label: "Contact" },
  { href: "/reservations", label: "Reservations" },
];

function TikTokIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      className={className}
      aria-hidden="true"
    >
      <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-5.2 1.74 2.89 2.89 0 0 1 2.31-4.64 2.93 2.93 0 0 1 .88.13V9.4a6.84 6.84 0 0 0-1-.05A6.33 6.33 0 0 0 5 20.1a6.34 6.34 0 0 0 10.86-4.43v-7a8.16 8.16 0 0 0 4.77 1.52v-3.4a4.85 4.85 0 0 1-1-.1z" />
    </svg>
  );
}

export default function Footer() {
  return (
    <footer className="border-t border-white/10 bg-charcoal" role="contentinfo">
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-4">
          <div>
            <Logo showTagline />
            <p className="mt-4 text-sm leading-relaxed text-warm-white/60">
              Three cuisines, one craving. Bold flavors from Indian, Chinese, and
              burger traditions collide at Zaiga.
            </p>
            <div className="mt-6 flex gap-4">
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-full p-2 text-warm-white/60 transition-colors hover:bg-saffron/20 hover:text-saffron"
                aria-label="Follow us on Instagram"
              >
                <Instagram size={20} />
              </a>
              <a
                href="https://facebook.com"
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-full p-2 text-warm-white/60 transition-colors hover:bg-saffron/20 hover:text-saffron"
                aria-label="Follow us on Facebook"
              >
                <Facebook size={20} />
              </a>
              <a
                href="https://tiktok.com"
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-full p-2 text-warm-white/60 transition-colors hover:bg-saffron/20 hover:text-saffron"
                aria-label="Follow us on TikTok"
              >
                <TikTokIcon className="h-5 w-5" />
              </a>
            </div>
          </div>

          <div>
            <h3 className="font-display text-lg font-semibold text-warm-white">
              Our Cuisines
            </h3>
            <ul className="mt-4 space-y-2" role="list">
              {cuisineLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-warm-white/60 transition-colors hover:text-saffron"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="font-display text-lg font-semibold text-warm-white">
              Quick Links
            </h3>
            <ul className="mt-4 space-y-2" role="list">
              {quickLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-warm-white/60 transition-colors hover:text-saffron"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="font-display text-lg font-semibold text-warm-white">
              Stay in the Loop
            </h3>
            <p className="mt-2 text-sm text-warm-white/60">
              Get event updates and exclusive offers.
            </p>
            <NewsletterForm className="mt-4" variant="footer" />
            <div className="mt-6 space-y-1 text-sm text-warm-white/60">
              {OPENING_HOURS.map((row) => (
                <p key={row.days}>
                  <span className="text-warm-white/80">{row.days}:</span>{" "}
                  {row.hours}
                </p>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-white/10 pt-8 sm:flex-row">
          <p className="text-sm text-warm-white/40">
            &copy; {new Date().getFullYear()} {RESTAURANT.name}. All rights
            reserved.
          </p>
          <p className="text-sm text-warm-white/40">{RESTAURANT.address}</p>
        </div>
      </div>
    </footer>
  );
}
