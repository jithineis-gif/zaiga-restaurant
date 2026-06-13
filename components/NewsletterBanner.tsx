import FadeIn from "./FadeIn";
import NewsletterForm from "./NewsletterForm";

export default function NewsletterBanner() {
  return (
    <section className="section-padding section-light" aria-label="Newsletter signup">
      <div className="mx-auto max-w-7xl">
        <FadeIn>
          <div className="rounded-3xl bg-gradient-to-r from-saffron/10 via-mustard/10 to-crimson/10 p-8 sm:p-12">
            <div className="mx-auto max-w-2xl text-center">
              <h2 className="font-display text-3xl font-bold text-charcoal sm:text-4xl">
                Stay in the <span className="text-saffron">Flavor Loop</span>
              </h2>
              <p className="mt-3 text-charcoal/70">
                Be first to know about spice nights, new menu drops, and exclusive offers.
              </p>
              <NewsletterForm className="mt-8 justify-center" variant="banner" />
            </div>
          </div>
        </FadeIn>
      </div>
    </section>
  );
}
