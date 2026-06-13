"use client";

import { motion } from "framer-motion";
import { UtensilsCrossed } from "lucide-react";

export default function LoadingScreen() {
  return (
    <div
      className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-charcoal"
      role="status"
      aria-label="Loading Zaiga Restaurant"
    >
      <motion.div
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.5 }}
        className="text-center"
      >
        <h1 className="font-display text-4xl font-bold text-warm-white">
          Zaiga<span className="text-saffron">.</span>
        </h1>
        <p className="mt-2 text-sm tracking-widest text-mustard/80 uppercase">
          Restaurant
        </p>
      </motion.div>

      <motion.div
        animate={{ rotate: 360 }}
        transition={{ duration: 3, repeat: Infinity, ease: "linear" }}
        className="mt-8"
        aria-hidden="true"
      >
        <div className="relative">
          <div className="h-16 w-16 rounded-full border-4 border-saffron/30 border-t-saffron" />
          <UtensilsCrossed
            size={24}
            className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-mustard"
          />
        </div>
      </motion.div>

      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.5 }}
        className="mt-6 text-sm text-warm-white/50"
      >
        Plating up something delicious...
      </motion.p>
    </div>
  );
}
