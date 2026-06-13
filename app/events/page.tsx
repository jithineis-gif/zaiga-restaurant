import PageHeader from "@/components/PageHeader";
import EventCard from "@/components/EventCard";
import FadeIn from "@/components/FadeIn";
import { events } from "@/lib/eventsData";
import { createMetadata } from "@/lib/metadata";

export const metadata = createMetadata({
  title: "Events",
  description:
    "Upcoming events at Zaiga Restaurant — spice nights, banquets, burger battles, and Sunday brunch buffets.",
  path: "/events",
});

export default function EventsPage() {
  return (
    <>
      <PageHeader
        title="Events"
        subtitle="From spice nights to burger battles — there's always something happening at Zaiga."
      />

      <section className="section-padding pt-0 section-dark">
        <div className="mx-auto max-w-7xl">
          <div className="grid gap-8 md:grid-cols-2">
            {events.map((event, i) => (
              <EventCard key={event.id} event={event} index={i} />
            ))}
          </div>

          <FadeIn className="mt-16 text-center">
            <p className="text-warm-white/60">
              Want a private event?{" "}
              <a href="/contact" className="font-semibold text-saffron transition-colors hover:text-saffron/80">
                Get in touch
              </a>{" "}
              to discuss bespoke bookings for groups of 20+.
            </p>
          </FadeIn>
        </div>
      </section>
    </>
  );
}
