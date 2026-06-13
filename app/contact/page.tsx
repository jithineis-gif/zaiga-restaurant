import { MapPin, Phone, Mail, MessageCircle, Bus, Car } from "lucide-react";
import PageHeader from "@/components/PageHeader";
import ContactForm from "@/components/ContactForm";
import FadeIn from "@/components/FadeIn";
import { RESTAURANT, OPENING_HOURS } from "@/lib/constants";
import { createMetadata } from "@/lib/metadata";

export const metadata = createMetadata({
  title: "Contact",
  description:
    "Get in touch with Zaiga Restaurant. Find our address, opening hours, phone, email, and WhatsApp.",
  path: "/contact",
});

export default function ContactPage() {
  const whatsappUrl = `https://wa.me/${RESTAURANT.whatsapp}?text=${encodeURIComponent("Hi Zaiga! I have a question.")}`;

  return (
    <>
      <PageHeader
        title="Contact Us"
        subtitle="We'd love to hear from you — questions, feedback, or just to say hello."
      />

      <section className="section-padding pt-0 section-dark">
        <div className="mx-auto max-w-7xl">
          <div className="grid gap-12 lg:grid-cols-2">
            <FadeIn>
              <div className="rounded-2xl border border-white/10 bg-charcoal/50 p-6 sm:p-8">
                <ContactForm />
              </div>
            </FadeIn>

            <FadeIn delay={0.15}>
              <div className="space-y-8">
                <div className="space-y-5">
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
                      <a href={`tel:${RESTAURANT.phone}`} className="text-warm-white/60 hover:text-saffron">
                        {RESTAURANT.phone}
                      </a>
                    </div>
                  </div>
                  <div className="flex gap-4">
                    <Mail className="mt-1 shrink-0 text-saffron" size={20} aria-hidden="true" />
                    <div>
                      <h3 className="font-semibold text-warm-white">Email</h3>
                      <a href={`mailto:${RESTAURANT.email}`} className="text-warm-white/60 hover:text-saffron">
                        {RESTAURANT.email}
                      </a>
                    </div>
                  </div>
                  <div className="flex gap-4">
                    <MessageCircle className="mt-1 shrink-0 text-[#25D366]" size={20} aria-hidden="true" />
                    <div>
                      <h3 className="font-semibold text-warm-white">WhatsApp</h3>
                      <a
                        href={whatsappUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-warm-white/60 hover:text-[#25D366]"
                      >
                        Chat with us on WhatsApp
                      </a>
                    </div>
                  </div>
                </div>

                <div className="rounded-2xl border border-white/10 bg-charcoal/50 p-6">
                  <h3 className="font-display text-lg font-semibold text-warm-white">Opening Hours</h3>
                  <table className="mt-4 w-full text-sm" aria-label="Opening hours">
                    <tbody>
                      {OPENING_HOURS.map((row) => (
                        <tr key={row.days} className="border-b border-white/5 last:border-0">
                          <td className="py-2 text-warm-white/80">{row.days}</td>
                          <td className="py-2 text-right text-warm-white/60">{row.hours}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>

                <div className="space-y-4">
                  <div className="flex gap-3 rounded-xl border border-white/10 bg-charcoal/50 p-4">
                    <Car className="shrink-0 text-mustard" size={20} aria-hidden="true" />
                    <p className="text-sm text-warm-white/60">
                      <strong className="text-warm-white">Parking:</strong> Free street parking after 6pm.
                      NCP car park 2 minutes walk on Flavor Lane.
                    </p>
                  </div>
                  <div className="flex gap-3 rounded-xl border border-white/10 bg-charcoal/50 p-4">
                    <Bus className="shrink-0 text-mustard" size={20} aria-hidden="true" />
                    <p className="text-sm text-warm-white/60">
                      <strong className="text-warm-white">Public Transport:</strong> 5 min walk from
                      Liverpool Street Station. Bus routes 8, 25, and 388 stop nearby.
                    </p>
                  </div>
                </div>

                <div
                  className="flex h-64 items-center justify-center rounded-2xl border border-white/10 bg-charcoal/80"
                  role="img"
                  aria-label="Google Maps showing Zaiga Restaurant location"
                >
                  <div className="text-center">
                    <MapPin className="mx-auto text-saffron" size={40} aria-hidden="true" />
                    <p className="mt-3 text-sm text-warm-white/50">Google Maps embed placeholder</p>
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
