import { MapPin, Clock, Phone } from "lucide-react";
import FadeIn from "./FadeIn";
import { RESTAURANT, OPENING_HOURS } from "@/lib/constants";

export default function HoursLocation() {
  return (
    <section className="section-padding section-dark" aria-label="Hours and location">
      <div className="mx-auto max-w-7xl">
        <div className="grid gap-12 lg:grid-cols-2">
          <FadeIn>
            <h2 className="heading-display text-warm-white">
              Find <span className="text-mustard">Us</span>
            </h2>
            <p className="mt-4 text-warm-white/60">
              Located in the heart of the city, Zaiga is easy to reach by tube, bus, or car.
            </p>

            <div className="mt-8 space-y-6">
              <div className="flex gap-4">
                <MapPin className="mt-1 shrink-0 text-saffron" size={20} aria-hidden="true" />
                <div>
                  <h3 className="font-semibold text-warm-white">Address</h3>
                  <p className="text-warm-white/60">{RESTAURANT.address}</p>
                </div>
              </div>
              <div className="flex gap-4">
                <Phone className="mt-1 shrink-0 text-saffron" size={20} aria-hidden="true" />
                <div>
                  <h3 className="font-semibold text-warm-white">Phone</h3>
                  <a href={`tel:${RESTAURANT.phone}`} className="text-warm-white/60 transition-colors hover:text-saffron">
                    {RESTAURANT.phone}
                  </a>
                </div>
              </div>
              <div className="flex gap-4">
                <Clock className="mt-1 shrink-0 text-saffron" size={20} aria-hidden="true" />
                <div>
                  <h3 className="font-semibold text-warm-white">Opening Hours</h3>
                  <ul className="mt-1 space-y-1" role="list">
                    {OPENING_HOURS.map((row) => (
                      <li key={row.days} className="text-warm-white/60">
                        <span className="text-warm-white/80">{row.days}:</span> {row.hours}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </FadeIn>

          <FadeIn delay={0.2}>
            <div className="overflow-hidden rounded-2xl border border-white/10">
              <div
                className="flex h-80 items-center justify-center bg-charcoal/80 lg:h-full lg:min-h-[360px]"
                role="img"
                aria-label="Map showing Zaiga Restaurant location"
              >
                <div className="text-center">
                  <MapPin className="mx-auto text-saffron" size={48} aria-hidden="true" />
                  <p className="mt-4 font-display text-lg text-warm-white">Interactive Map</p>
                  <p className="mt-2 text-sm text-warm-white/50">
                    Google Maps embed placeholder
                  </p>
                  <p className="mt-1 text-xs text-warm-white/30">{RESTAURANT.address}</p>
                </div>
              </div>
            </div>
          </FadeIn>
        </div>
      </div>
    </section>
  );
}
