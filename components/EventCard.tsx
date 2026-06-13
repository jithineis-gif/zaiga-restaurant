"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { Calendar, Clock } from "lucide-react";
import { Event } from "@/types";
import FadeIn from "./FadeIn";

interface EventCardProps {
  event: Event;
  index?: number;
}

export default function EventCard({ event, index = 0 }: EventCardProps) {
  return (
    <FadeIn delay={index * 0.1}>
      <motion.article
        whileHover={{ y: -6 }}
        className="group overflow-hidden rounded-2xl border border-white/10 bg-charcoal/50"
      >
        <div className="relative h-56 overflow-hidden">
          <Image
            src={event.image}
            alt={event.title}
            fill
            sizes="(max-width: 768px) 100vw, 50vw"
            className="object-cover transition-transform duration-700 group-hover:scale-105"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-charcoal to-transparent" />
          <span className="absolute top-4 left-4 rounded-full bg-saffron px-3 py-1 text-xs font-bold text-warm-white uppercase">
            {event.category}
          </span>
        </div>

        <div className="p-6">
          <h3 className="font-display text-xl font-bold text-warm-white">{event.title}</h3>

          <div className="mt-3 flex flex-wrap gap-4 text-sm text-warm-white/60">
            <span className="flex items-center gap-1.5">
              <Calendar size={14} aria-hidden="true" />
              {event.date}
            </span>
            <span className="flex items-center gap-1.5">
              <Clock size={14} aria-hidden="true" />
              {event.time}
            </span>
          </div>

          <p className="mt-4 text-sm leading-relaxed text-warm-white/60">{event.description}</p>

          <button type="button" className="btn-primary mt-6 text-sm">
            RSVP Now
          </button>
        </div>
      </motion.article>
    </FadeIn>
  );
}
