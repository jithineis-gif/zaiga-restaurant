"use client";

import { useState, useEffect, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronLeft, ChevronRight, Star, Quote } from "lucide-react";
import { testimonials } from "@/lib/testimonialsData";

export default function TestimonialSlider() {
  const [current, setCurrent] = useState(0);
  const [direction, setDirection] = useState(0);

  const next = useCallback(() => {
    setDirection(1);
    setCurrent((prev) => (prev + 1) % testimonials.length);
  }, []);

  const prev = useCallback(() => {
    setDirection(-1);
    setCurrent((prev) => (prev - 1 + testimonials.length) % testimonials.length);
  }, []);

  useEffect(() => {
    const timer = setInterval(next, 6000);
    return () => clearInterval(timer);
  }, [next]);

  const testimonial = testimonials[current];

  const variants = {
    enter: (dir: number) => ({ x: dir > 0 ? 100 : -100, opacity: 0 }),
    center: { x: 0, opacity: 1 },
    exit: (dir: number) => ({ x: dir > 0 ? -100 : 100, opacity: 0 }),
  };

  return (
    <div className="relative mx-auto max-w-3xl" aria-label="Customer testimonials">
      <Quote
        className="absolute -top-4 -left-2 text-saffron/20 sm:-left-8"
        size={64}
        aria-hidden="true"
      />

      <div className="overflow-hidden rounded-2xl border border-white/10 bg-charcoal/50 p-8 sm:p-12">
        <AnimatePresence mode="wait" custom={direction}>
          <motion.div
            key={current}
            custom={direction}
            variants={variants}
            initial="enter"
            animate="center"
            exit="exit"
            transition={{ duration: 0.4 }}
          >
            <div className="flex gap-1" aria-label={`${testimonial.rating} out of 5 stars`}>
              {Array.from({ length: testimonial.rating }).map((_, i) => (
                <Star
                  key={i}
                  size={18}
                  className="fill-mustard text-mustard"
                  aria-hidden="true"
                />
              ))}
            </div>

            <blockquote className="mt-6 font-display text-xl leading-relaxed text-warm-white sm:text-2xl">
              &ldquo;{testimonial.text}&rdquo;
            </blockquote>

            <footer className="mt-6 flex items-center justify-between">
              <div>
                <cite className="not-italic font-semibold text-warm-white">
                  {testimonial.name}
                </cite>
                <p className="text-sm text-warm-white/50">{testimonial.cuisine} lover</p>
              </div>
              <span className="text-sm text-warm-white/30">
                {current + 1} / {testimonials.length}
              </span>
            </footer>
          </motion.div>
        </AnimatePresence>
      </div>

      <div className="mt-6 flex items-center justify-center gap-4">
        <button
          type="button"
          onClick={prev}
          className="rounded-full border border-white/20 p-2 text-warm-white transition-colors hover:border-saffron hover:text-saffron"
          aria-label="Previous testimonial"
        >
          <ChevronLeft size={20} />
        </button>

        <div className="flex gap-2" role="tablist" aria-label="Testimonial navigation">
          {testimonials.map((_, i) => (
            <button
              key={i}
              type="button"
              role="tab"
              aria-selected={i === current}
              aria-label={`Go to testimonial ${i + 1}`}
              onClick={() => {
                setDirection(i > current ? 1 : -1);
                setCurrent(i);
              }}
              className={`h-2 rounded-full transition-all ${
                i === current ? "w-8 bg-saffron" : "w-2 bg-white/20 hover:bg-white/40"
              }`}
            />
          ))}
        </div>

        <button
          type="button"
          onClick={next}
          className="rounded-full border border-white/20 p-2 text-warm-white transition-colors hover:border-saffron hover:text-saffron"
          aria-label="Next testimonial"
        >
          <ChevronRight size={20} />
        </button>
      </div>
    </div>
  );
}
