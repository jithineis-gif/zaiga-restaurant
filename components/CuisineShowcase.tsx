"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import FadeIn from "./FadeIn";

const cuisines = [
  {
    id: "indian",
    name: "Indian",
    emoji: "🍛",
    description: "Aromatic spices, tandoor perfection, and soul-warming curries crafted with generational recipes.",
    image: "https://images.unsplash.com/photo-1585937421612-70a008356fbe?w=600&q=80",
    href: "/menu?category=indian",
    cardClass: "cuisine-card-indian",
    accent: "text-saffron",
    border: "hover:border-saffron/50",
  },
  {
    id: "chinese",
    name: "Chinese",
    emoji: "🥡",
    description: "Wok-fired classics with authentic Sichuan heat, delicate dim sum, and bold umami flavours.",
    image: "https://images.unsplash.com/photo-1525755662778-989d0520907e?w=600&q=80",
    href: "/menu?category=chinese",
    cardClass: "cuisine-card-chinese",
    accent: "text-crimson",
    border: "hover:border-crimson/50",
  },
  {
    id: "burgers",
    name: "Burgers",
    emoji: "🍔",
    description: "Smash patties, loaded fries, and street-food attitude. Bold, messy, and absolutely unapologetic.",
    image: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=600&q=80",
    href: "/menu?category=burgers",
    cardClass: "cuisine-card-burgers",
    accent: "text-mustard",
    border: "hover:border-mustard/50",
    street: true,
  },
];

export default function CuisineShowcase() {
  return (
    <section id="cuisines" className="section-padding section-dark" aria-label="Cuisine showcase">
      <div className="mx-auto max-w-7xl">
        <FadeIn className="text-center">
          <h2 className="heading-display text-warm-white">
            Three Worlds. <span className="text-saffron">One Table.</span>
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-warm-white/60">
            Pick a lane or mix all three — every cuisine at Zaiga is crafted by a dedicated head chef.
          </p>
        </FadeIn>

        <div className="mt-12 grid gap-8 md:grid-cols-3">
          {cuisines.map((cuisine, i) => (
            <FadeIn key={cuisine.id} delay={i * 0.15}>
              <motion.div
                whileHover={{ y: -8 }}
                className={`group overflow-hidden border border-white/10 bg-charcoal/50 ${cuisine.cardClass} ${cuisine.border} ${
                  cuisine.street ? "rounded-none border-4 border-charcoal shadow-street" : "rounded-2xl"
                }`}
              >
                <div className={`relative h-56 overflow-hidden ${cuisine.street ? "border-b-4 border-charcoal" : ""}`}>
                  <Image
                    src={cuisine.image}
                    alt={`${cuisine.name} cuisine at Zaiga`}
                    fill
                    sizes="(max-width: 768px) 100vw, 33vw"
                    className={`object-cover transition-transform duration-700 group-hover:scale-110 ${
                      cuisine.street ? "contrast-125 saturate-150" : ""
                    }`}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-charcoal to-transparent" />
                  <span className="absolute top-4 left-4 text-3xl" aria-hidden="true">
                    {cuisine.emoji}
                  </span>
                </div>

                <div className="p-6">
                  <h3
                    className={`font-display text-2xl font-bold text-warm-white ${
                      cuisine.street ? "uppercase tracking-wide" : ""
                    }`}
                  >
                    {cuisine.name}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-warm-white/60">
                    {cuisine.description}
                  </p>
                  <Link
                    href={cuisine.href}
                    className={`mt-4 inline-flex items-center gap-2 text-sm font-semibold transition-all ${cuisine.accent}`}
                  >
                    Explore {cuisine.name}
                    <ArrowRight size={16} className="transition-transform group-hover:translate-x-1" />
                  </Link>
                </div>
              </motion.div>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}
