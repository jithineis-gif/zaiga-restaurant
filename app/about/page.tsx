import Image from "next/image";
import PageHeader from "@/components/PageHeader";
import ChefCard from "@/components/ChefCard";
import FadeIn from "@/components/FadeIn";
import { chefs } from "@/lib/chefsData";
import { createMetadata } from "@/lib/metadata";
import { Leaf, Flame, Heart, Award } from "lucide-react";

export const metadata = createMetadata({
  title: "About Us",
  description:
    "Discover Zaiga's story — born from a love of bold flavors across Indian, Chinese, and burger traditions.",
  path: "/about",
});

const values = [
  {
    icon: Leaf,
    title: "Fresh Ingredients",
    description: "Sourced daily from trusted local suppliers. No shortcuts, no frozen compromises.",
  },
  {
    icon: Flame,
    title: "No Compromise on Flavor",
    description: "Every dish is crafted by a dedicated head chef who lives and breathes their cuisine.",
  },
  {
    icon: Heart,
    title: "Welcoming to All",
    description: "Families, foodies, first-dates, and solo diners — everyone has a seat at Zaiga.",
  },
];

const awards = [
  "Best Multi-Cuisine Restaurant 2025 — London Food Awards",
  "Top 10 Curry Houses — Time Out London",
  "People's Choice Burger — Street Food UK",
];

const galleryPhotos = [
  "https://images.unsplash.com/photo-1559339352-11d035aa65de?w=400&q=80",
  "https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=400&q=80",
  "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=400&q=80",
  "https://images.unsplash.com/photo-1577219491135-ce391730fb2c?w=400&q=80",
];

export default function AboutPage() {
  return (
    <>
      <PageHeader
        title="Our Story"
        subtitle="Born from a love of bold flavors across three great culinary traditions."
      />

      <section className="section-padding pt-0 section-dark">
        <div className="mx-auto max-w-7xl">
          <FadeIn>
            <div className="mx-auto max-w-3xl text-center">
              <p className="text-lg leading-relaxed text-warm-white/70">
                Zaiga started as a late-night dream between three chefs who couldn&apos;t stop
                arguing about whose cuisine was better. Instead of picking a winner, they built a
                restaurant where Indian warmth, Chinese fire, and burger swagger could coexist —
                and collide — on the same table.
              </p>
              <p className="mt-4 text-lg leading-relaxed text-warm-white/70">
                Today, Zaiga is a vibrant hub where families share biryani and burgers, couples
                split dim sum and naan, and solo diners chase spice levels they never knew they
                could handle. Three cuisines. One craving. That&apos;s the Zaiga way.
              </p>
            </div>
          </FadeIn>
        </div>
      </section>

      <section className="section-padding section-light" aria-label="Our values">
        <div className="mx-auto max-w-7xl">
          <FadeIn className="text-center">
            <h2 className="heading-display text-charcoal">
              What We <span className="text-saffron">Stand For</span>
            </h2>
          </FadeIn>
          <div className="mt-12 grid gap-8 md:grid-cols-3">
            {values.map((value, i) => (
              <FadeIn key={value.title} delay={i * 0.1}>
                <div className="rounded-2xl border border-charcoal/10 bg-warm-white p-8 text-center shadow-sm">
                  <value.icon className="mx-auto text-saffron" size={36} aria-hidden="true" />
                  <h3 className="mt-4 font-display text-xl font-bold text-charcoal">{value.title}</h3>
                  <p className="mt-2 text-sm text-charcoal/70">{value.description}</p>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      <section className="section-padding section-dark" aria-label="Chef team">
        <div className="mx-auto max-w-7xl">
          <FadeIn className="text-center">
            <h2 className="heading-display text-warm-white">
              Meet the <span className="text-mustard">Chefs</span>
            </h2>
            <p className="mx-auto mt-4 max-w-2xl text-warm-white/60">
              Three head chefs. Three cuisines. One shared obsession with flavour.
            </p>
          </FadeIn>
          <div className="mt-12 grid gap-8 md:grid-cols-3">
            {chefs.map((chef, i) => (
              <ChefCard key={chef.id} chef={chef} index={i} />
            ))}
          </div>
        </div>
      </section>

      <section className="section-padding section-light" aria-label="Awards">
        <div className="mx-auto max-w-7xl">
          <FadeIn className="text-center">
            <h2 className="heading-display text-charcoal">
              Recognition <span className="text-mustard">&amp;</span> Awards
            </h2>
          </FadeIn>
          <div className="mt-8 space-y-4">
            {awards.map((award, i) => (
              <FadeIn key={award} delay={i * 0.1}>
                <div className="flex items-center gap-4 rounded-xl border border-charcoal/10 bg-warm-white p-5">
                  <Award className="shrink-0 text-mustard" size={24} aria-hidden="true" />
                  <p className="font-medium text-charcoal">{award}</p>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      <section className="section-padding section-dark" aria-label="Behind the scenes">
        <div className="mx-auto max-w-7xl">
          <FadeIn className="text-center">
            <h2 className="heading-display text-warm-white">
              Behind the <span className="text-saffron">Scenes</span>
            </h2>
          </FadeIn>
          <div className="mt-12 grid grid-cols-2 gap-4 md:grid-cols-4">
            {galleryPhotos.map((src, i) => (
              <FadeIn key={src} delay={i * 0.08}>
                <div className="relative aspect-square overflow-hidden rounded-2xl">
                  <Image
                    src={src}
                    alt={`Behind the scenes at Zaiga ${i + 1}`}
                    fill
                    sizes="(max-width: 768px) 50vw, 25vw"
                    className="object-cover transition-transform duration-500 hover:scale-105"
                  />
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
