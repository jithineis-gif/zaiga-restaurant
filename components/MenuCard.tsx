"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { Star } from "lucide-react";
import { MenuItem } from "@/types";
import { formatPrice } from "@/lib/utils";
import { cn } from "@/lib/utils";
import DietaryBadges from "./DietaryBadges";
import SpiceIndicator from "./SpiceIndicator";

interface MenuCardProps {
  item: MenuItem;
  index?: number;
}

const cardStyles = {
  indian: "menu-card-indian",
  chinese: "menu-card-chinese",
  burgers: "menu-card-burgers",
  drinks: "menu-card-indian",
  desserts: "menu-card-chinese",
  specials: "menu-card-indian",
};

export default function MenuCard({ item, index = 0 }: MenuCardProps) {
  const isBurger = item.category === "burgers";
  const cuisineVariant = isBurger
    ? "burgers"
    : item.category === "chinese"
      ? "chinese"
      : "indian";

  return (
    <motion.article
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.5, delay: index * 0.08 }}
      className={cn(
        "group relative overflow-hidden",
        cardStyles[item.category],
        isBurger && "transform transition-transform hover:-rotate-1"
      )}
    >
      {item.chefsPick && (
        <div
          className={cn(
            "absolute top-3 left-3 z-10 flex items-center gap-1 px-3 py-1 text-xs font-bold uppercase tracking-wider",
            isBurger
              ? "bg-charcoal text-mustard"
              : "rounded-full bg-mustard text-charcoal"
          )}
        >
          <Star size={12} fill="currentColor" aria-hidden="true" />
          Chef&apos;s Pick
        </div>
      )}

      <div
        className={cn(
          "relative overflow-hidden",
          isBurger ? "h-56 border-b-4 border-charcoal" : "h-52 rounded-t-2xl"
        )}
      >
        <Image
          src={item.image}
          alt={item.name}
          fill
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
          className={cn(
            "object-cover transition-transform duration-700",
            isBurger
              ? "contrast-125 saturate-150 group-hover:scale-110"
              : "group-hover:scale-105"
          )}
        />
        {isBurger && (
          <div className="absolute inset-0 bg-gradient-to-t from-charcoal/80 via-transparent to-mustard/20 mix-blend-multiply" />
        )}
        {!isBurger && (
          <div className="absolute inset-0 bg-gradient-to-t from-charcoal via-transparent to-transparent opacity-60" />
        )}
      </div>

      <div className={cn("p-5", isBurger && "bg-charcoal/90")}>
        <div className="flex items-start justify-between gap-3">
          <h3
            className={cn(
              "font-display font-bold text-warm-white",
              isBurger ? "text-xl uppercase tracking-wide" : "text-lg"
            )}
          >
            {item.name}
          </h3>
          <span
            className={cn(
              "shrink-0 font-bold",
              isBurger ? "text-2xl text-mustard" : "text-lg text-saffron"
            )}
          >
            {formatPrice(item.price)}
          </span>
        </div>

        <p className="mt-2 text-sm leading-relaxed text-warm-white/60 line-clamp-2">
          {item.description}
        </p>

        <div className="mt-4 space-y-3">
          <DietaryBadges tags={item.dietary} />
          {item.spiceLevel !== undefined && item.spiceLevel > 0 && (
            <SpiceIndicator level={item.spiceLevel} variant={cuisineVariant} />
          )}
        </div>

        {isBurger && (
          <div className="mt-4 h-1 w-full bg-mustard" aria-hidden="true" />
        )}
      </div>
    </motion.article>
  );
}
