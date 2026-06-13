import Hero from "@/components/Hero";
import CuisineShowcase from "@/components/CuisineShowcase";
import FeaturedDishes from "@/components/FeaturedDishes";
import TestimonialSlider from "@/components/TestimonialSlider";
import HoursLocation from "@/components/HoursLocation";
import NewsletterBanner from "@/components/NewsletterBanner";
import FadeIn from "@/components/FadeIn";
import JsonLd from "@/components/JsonLd";
import { createMetadata } from "@/lib/metadata";

export const metadata = createMetadata({
  title: "Home",
  description:
    "Zaiga Restaurant — Three Cuisines. One Craving. Indian, Chinese, and burger dishes in a vibrant modern casual dining atmosphere.",
  path: "/",
});

export default function HomePage() {
  return (
    <>
      <JsonLd />
      <Hero />
      <CuisineShowcase />
      <FeaturedDishes />

      <section className="section-padding section-dark" aria-label="About Zaiga">
        <div className="mx-auto max-w-7xl">
          <FadeIn className="mx-auto max-w-3xl text-center">
            <h2 className="heading-display text-warm-white">
              Welcome to <span className="text-saffron">Zaiga</span>
            </h2>
            <p className="mt-6 text-lg leading-relaxed text-warm-white/70">
              We started Zaiga with a simple belief: great food shouldn&apos;t make you choose.
              Why settle for one cuisine when you can have the smoky depth of a tandoor, the fiery
              wok hei of Sichuan, and the messy joy of a smash burger — all in one meal?
            </p>
            <p className="mt-4 text-lg leading-relaxed text-warm-white/70">
              Our kitchen is a collision of three culinary worlds, each led by a passionate head
              chef who refuses to compromise on flavour. Whether you&apos;re here for date night,
              family Sunday brunch, or a solo spice adventure — you&apos;re family at Zaiga.
            </p>
          </FadeIn>
        </div>
      </section>

      <section className="section-padding section-light" aria-label="Testimonials">
        <div className="mx-auto max-w-7xl">
          <FadeIn className="text-center">
            <h2 className="heading-display text-charcoal">
              What Our <span className="text-saffron">Guests Say</span>
            </h2>
          </FadeIn>
          <div className="mt-12">
            <TestimonialSlider />
          </div>
        </div>
      </section>

      <HoursLocation />
      <NewsletterBanner />
    </>
  );
}
