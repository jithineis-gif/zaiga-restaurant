"use client";

import { useState } from "react";
import Image from "next/image";
import { AnimatePresence } from "framer-motion";
import PageHeader from "@/components/PageHeader";
import GalleryLightbox from "@/components/GalleryLightbox";
import FadeIn from "@/components/FadeIn";
import { galleryImages } from "@/lib/galleryData";
import { cn } from "@/lib/utils";

const filters = [
  { id: "all", label: "All" },
  { id: "indian", label: "Indian Dishes" },
  { id: "chinese", label: "Chinese Dishes" },
  { id: "burgers", label: "Burgers" },
  { id: "vibe", label: "Restaurant Vibe" },
] as const;

type FilterId = (typeof filters)[number]["id"];

export default function GalleryPage() {
  const [activeFilter, setActiveFilter] = useState<FilterId>("all");
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const filtered =
    activeFilter === "all"
      ? galleryImages
      : galleryImages.filter((img) => img.category === activeFilter);

  return (
    <>
      <PageHeader
        title="Gallery"
        subtitle="A visual feast — dishes, vibes, and everything in between."
      />

      <section className="section-padding pt-0 section-dark">
        <div className="mx-auto max-w-7xl">
          <div className="flex flex-wrap justify-center gap-2" role="group" aria-label="Gallery filters">
            {filters.map((filter) => (
              <button
                key={filter.id}
                type="button"
                onClick={() => setActiveFilter(filter.id)}
                className={cn(
                  "rounded-full border px-4 py-2 text-sm font-medium transition-all",
                  activeFilter === filter.id
                    ? "border-saffron bg-saffron/20 text-saffron"
                    : "border-white/10 text-warm-white/60 hover:border-white/30"
                )}
                aria-pressed={activeFilter === filter.id}
              >
                {filter.label}
              </button>
            ))}
          </div>

          <div className="mt-10 columns-1 gap-4 sm:columns-2 lg:columns-3">
            {filtered.map((image, i) => (
              <FadeIn key={image.id} delay={i * 0.05}>
                <button
                  type="button"
                  onClick={() => setLightboxIndex(galleryImages.findIndex((g) => g.id === image.id))}
                  className="group mb-4 block w-full overflow-hidden rounded-2xl focus:outline-none focus-visible:ring-2 focus-visible:ring-mustard"
                  aria-label={`View ${image.alt}`}
                >
                  <div className="relative">
                    <Image
                      src={image.src}
                      alt={image.alt}
                      width={600}
                      height={400}
                      className="w-full object-cover transition-transform duration-500 group-hover:scale-105"
                      style={{ height: `${280 + (i % 3) * 60}px` }}
                    />
                    <div className="absolute inset-0 bg-charcoal/0 transition-colors group-hover:bg-charcoal/30" />
                  </div>
                </button>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      <AnimatePresence>
        {lightboxIndex !== null && (
          <GalleryLightbox
            images={galleryImages}
            initialIndex={lightboxIndex}
            onClose={() => setLightboxIndex(null)}
          />
        )}
      </AnimatePresence>
    </>
  );
}
