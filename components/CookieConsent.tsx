"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Cookie } from "lucide-react";

const STORAGE_KEY = "zaiga-cookie-consent";

export default function CookieConsent() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const consent = localStorage.getItem(STORAGE_KEY);
    if (!consent) {
      const timer = setTimeout(() => setVisible(true), 1500);
      return () => clearTimeout(timer);
    }
  }, []);

  const accept = () => {
    localStorage.setItem(STORAGE_KEY, "accepted");
    setVisible(false);
  };

  const decline = () => {
    localStorage.setItem(STORAGE_KEY, "declined");
    setVisible(false);
  };

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 50 }}
          className="fixed right-4 bottom-24 left-4 z-50 mx-auto max-w-lg rounded-2xl border border-white/10 bg-charcoal/95 p-5 shadow-2xl backdrop-blur-md sm:right-6 sm:bottom-6 sm:left-auto"
          role="dialog"
          aria-label="Cookie consent"
        >
          <div className="flex gap-3">
            <Cookie className="mt-0.5 shrink-0 text-mustard" size={22} aria-hidden="true" />
            <div>
              <p className="text-sm leading-relaxed text-warm-white/80">
                We use cookies to improve your experience and analyse site
                traffic. By continuing, you agree to our cookie policy.
              </p>
              <div className="mt-4 flex flex-wrap gap-3">
                <button
                  type="button"
                  onClick={accept}
                  className="rounded-full bg-saffron px-4 py-2 text-sm font-semibold text-warm-white transition-colors hover:bg-saffron/90"
                >
                  Accept
                </button>
                <button
                  type="button"
                  onClick={decline}
                  className="rounded-full border border-white/20 px-4 py-2 text-sm font-medium text-warm-white/70 transition-colors hover:border-white/40"
                >
                  Decline
                </button>
              </div>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
