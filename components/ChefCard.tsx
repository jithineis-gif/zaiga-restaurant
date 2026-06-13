import Image from "next/image";
import FadeIn from "./FadeIn";
import { Chef } from "@/types";

interface ChefCardProps {
  chef: Chef;
  index?: number;
}

export default function ChefCard({ chef, index = 0 }: ChefCardProps) {
  return (
    <FadeIn delay={index * 0.15}>
      <article className="overflow-hidden rounded-2xl border border-white/10 bg-charcoal/50">
        <div className="relative h-72 overflow-hidden">
          <Image
            src={chef.image}
            alt={`${chef.name}, ${chef.role}`}
            fill
            sizes="(max-width: 768px) 100vw, 33vw"
            className="object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-charcoal via-transparent to-transparent" />
        </div>
        <div className="p-6">
          <span className="text-xs font-bold tracking-widest text-mustard uppercase">
            {chef.cuisine}
          </span>
          <h3 className="mt-2 font-display text-xl font-bold text-warm-white">{chef.name}</h3>
          <p className="text-sm text-saffron">{chef.role}</p>
          <p className="mt-3 text-sm leading-relaxed text-warm-white/60">{chef.bio}</p>
        </div>
      </article>
    </FadeIn>
  );
}
