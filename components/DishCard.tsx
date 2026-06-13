"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { formatPrice } from "@/lib/utils";
import { cn } from "@/lib/utils";

interface DishCardProps {
  name: string;
  description: string;
  price: number;
  image: string;
  cuisine: "indian" | "chinese" | "burgers";
  href?: string;
}

const cuisineAccent = {
  indian: "border-saffron text-saffron hover:shadow-glow-saffron",
  chinese: "border-crimson text-crimson hover:shadow-glow-crimson",
  burgers: "border-mustard text-mustard hover:shadow-glow-mustard",
};

export default function DishCard({
  name,
  description,
  price,
  image,
  cuisine,
  href = "/menu",
}: DishCardProps) {
  const isBurger = cuisine === "burgers";

  return (
    <motion.div
      whileHover={{ y: -8 }}
      transition={{ type: "spring", stiffness: 300 }}
      className={cn(
        "group overflow-hidden",
        isBurger
          ? "border-4 border-charcoal bg-charcoal shadow-street"
          : "rounded-2xl border border-white/10 bg-charcoal/50"
      )}
    >
      <div className={cn("relative h-64 overflow-hidden", isBurger && "h-72")}>
        <Image
          src={image}
          alt={name}
          fill
          sizes="(max-width: 768px) 100vw, 33vw"
          className={cn(
            "object-cover transition-transform duration-700 group-hover:scale-110",
            isBurger && "contrast-125 saturate-150"
          )}
        />
        <div
          className={cn(
            "absolute inset-0",
            isBurger
              ? "bg-gradient-to-t from-charcoal via-charcoal/40 to-mustard/30"
              : "bg-gradient-to-t from-charcoal via-charcoal/20 to-transparent"
          )}
        />
      </div>

      <div className="p-6">
        <div className="flex items-start justify-between gap-2">
          <h3
            className={cn(
              "font-display font-bold text-warm-white",
              isBurger && "text-xl uppercase tracking-wide"
            )}
          >
            {name}
          </h3>
          <span className="text-lg font-bold text-mustard">{formatPrice(price)}</span>
        </div>
        <p className="mt-2 text-sm text-warm-white/60">{description}</p>
        <Link
          href={href}
          className={cn(
            "mt-4 inline-flex items-center gap-2 text-sm font-semibold transition-all",
            cuisineAccent[cuisine]
          )}
        >
          View on Menu
          <ArrowRight size={16} className="transition-transform group-hover:translate-x-1" />
        </Link>
      </div>
    </motion.div>
  );
}
