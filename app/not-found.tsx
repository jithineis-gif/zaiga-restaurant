import Link from "next/link";
import { UtensilsCrossed, ArrowRight } from "lucide-react";

export default function NotFound() {
  return (
    <section className="flex min-h-screen flex-col items-center justify-center px-4 text-center">
      <UtensilsCrossed className="text-saffron/40" size={80} aria-hidden="true" />
      <h1 className="heading-display mt-8 text-warm-white">404</h1>
      <p className="mt-4 max-w-md text-lg text-warm-white/60">
        Looks like this page ran out of stock. Try our menu instead.
      </p>
      <div className="mt-8 flex flex-col gap-4 sm:flex-row">
        <Link href="/menu" className="btn-primary inline-flex items-center gap-2">
          Explore Menu
          <ArrowRight size={18} />
        </Link>
        <Link href="/" className="btn-secondary">
          Back to Home
        </Link>
      </div>
    </section>
  );
}
