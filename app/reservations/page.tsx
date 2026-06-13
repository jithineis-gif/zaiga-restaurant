import PageHeader from "@/components/PageHeader";
import BookingForm from "@/components/BookingForm";
import FadeIn from "@/components/FadeIn";
import { createMetadata } from "@/lib/metadata";
import { Info } from "lucide-react";

export const metadata = createMetadata({
  title: "Reservations",
  description:
    "Book a table at Zaiga Restaurant. Reserve online for Indian, Chinese, or burger dining experiences.",
  path: "/reservations",
});

export default function ReservationsPage() {
  return (
    <>
      <PageHeader
        title="Reserve a Table"
        subtitle="Secure your spot for an unforgettable multi-cuisine experience."
      />

      <section className="section-padding pt-0 section-dark">
        <div className="mx-auto max-w-7xl">
          <div className="grid gap-12 lg:grid-cols-5">
            <FadeIn className="lg:col-span-3">
              <div className="rounded-2xl border border-white/10 bg-charcoal/50 p-6 sm:p-8">
                <BookingForm />
              </div>
            </FadeIn>

            <FadeIn delay={0.2} className="lg:col-span-2">
              <div className="space-y-6">
                <div className="rounded-2xl border border-saffron/20 bg-saffron/5 p-6">
                  <div className="flex gap-3">
                    <Info className="mt-0.5 shrink-0 text-saffron" size={20} aria-hidden="true" />
                    <div>
                      <h3 className="font-display text-lg font-semibold text-warm-white">
                        Walk-In Policy
                      </h3>
                      <p className="mt-2 text-sm leading-relaxed text-warm-white/60">
                        We welcome walk-ins and always try to accommodate. However, weekends and
                        event nights fill up fast — booking ahead is strongly recommended.
                      </p>
                    </div>
                  </div>
                </div>

                <div className="rounded-2xl border border-white/10 bg-charcoal/50 p-6">
                  <h3 className="font-display text-lg font-semibold text-warm-white">
                    Cancellation Policy
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-warm-white/60">
                    Free cancellation up to 4 hours before your reservation. Late cancellations or
                    no-shows may incur a £10 per person charge for parties of 6 or more.
                  </p>
                </div>

                <div className="rounded-2xl border border-white/10 bg-charcoal/50 p-6">
                  <h3 className="font-display text-lg font-semibold text-warm-white">
                    OpenTable
                  </h3>
                  <div
                    className="mt-4 flex h-48 items-center justify-center rounded-xl border border-dashed border-white/20 bg-white/5"
                    role="img"
                    aria-label="OpenTable reservation widget placeholder"
                  >
                    <p className="text-sm text-warm-white/40">OpenTable embed placeholder</p>
                  </div>
                </div>
              </div>
            </FadeIn>
          </div>
        </div>
      </section>
    </>
  );
}
