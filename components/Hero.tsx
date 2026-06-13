"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowDown } from "lucide-react";
import { RESTAURANT } from "@/lib/constants";

const heroImages = [
  {
    src: "https://images.unsplash.com/photo-1585937421612-70a008356fbe?w=1920&q=80",
    alt: "Indian butter chicken and naan",
    label: "Indian",
    color: "#E8560A",
  },
  {
    src: "https://images.unsplash.com/photo-1525755662778-989d0520907e?w=1920&q=80",
    alt: "Chinese Kung Pao chicken",
    label: "Chinese",
    color: "#C0392B",
  },
  {
    src: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=1920&q=80",
    alt: "Zaiga smash burger",
    label: "Burgers",
    color: "#F0A500",
  },
];

export default function Hero() {
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrent((prev) => (prev + 1) % heroImages.length);
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  return (
    <section className="relative flex min-h-screen items-center justify-center overflow-hidden" aria-label="Hero">
      <AnimatePresence mode="wait">
        <motion.div
          key={current}
          initial={{ opacity: 0, scale: 1.1 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 1.2 }}
          className="absolute inset-0"
        >
          <Image
            src={heroImages[current].src}
            alt={heroImages[current].alt}
            fill
            priority
            sizes="100vw"
            className="object-cover"
          />
        </motion.div>
      </AnimatePresence>

      <div className="absolute inset-0 bg-gradient-to-b from-charcoal/70 via-charcoal/50 to-charcoal" />

      <div className="absolute top-1/2 right-8 hidden -translate-y-1/2 flex-col gap-3 lg:flex" aria-hidden="true">
        {heroImages.map((img, i) => (
          <button
            key={img.label}
            type="button"
            onClick={() => setCurrent(i)}
            className="h-12 w-1 rounded-full transition-all"
            style={{
              backgroundColor: i === current ? img.color : "rgba(255,255,255,0.2)",
              height: i === current ? "3rem" : "0.25rem",
            }}
            aria-label={`Show ${img.label} cuisine`}
          />
        ))}
      </div>

      <div className="relative z-10 mx-auto max-w-7xl px-4 py-32 text-center sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.3 }}
        >
          <span className="inline-block rounded-full border border-mustard/30 bg-mustard/10 px-4 py-1.5 text-sm font-medium tracking-widest text-mustard uppercase">
            {heroImages[current].label} Cuisine
          </span>

          <h1 className="heading-display mt-6 text-warm-white">
            {RESTAURANT.name.split(" ")[0]}
            <span className="text-saffron">.</span>
          </h1>

          <p className="mx-auto mt-4 max-w-xl font-display text-xl text-mustard sm:text-2xl">
            {RESTAURANT.tagline}
          </p>

          <p className="mx-auto mt-6 max-w-lg text-warm-white/70">
            Indian warmth, Chinese fire, and smash burger swagger — all under one roof.
            Your next craving starts here.
          </p>

          <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
            <Link href="/reservations" className="btn-primary min-w-[200px]">
              Reserve a Table
            </Link>
            <Link href="/menu" className="btn-secondary min-w-[200px]">
              Explore Menu
            </Link>
          </div>
        </motion.div>

        <motion.a
          href="#cuisines"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.5 }}
          className="mt-20 inline-flex flex-col items-center gap-2 text-warm-white/40 transition-colors hover:text-mustard"
          aria-label="Scroll to cuisines section"
        >
          <span className="text-xs tracking-widest uppercase">Discover</span>
          <ArrowDown size={20} className="animate-bounce" />
        </motion.a>
      </div>
    </section>
  );
}
