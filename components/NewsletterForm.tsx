"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { Send, CheckCircle } from "lucide-react";
import { cn } from "@/lib/utils";

const schema = z.object({
  email: z.string().email("Please enter a valid email address"),
});

type FormData = z.infer<typeof schema>;

interface NewsletterFormProps {
  className?: string;
  variant?: "banner" | "footer";
}

export default function NewsletterForm({
  className = "",
  variant = "banner",
}: NewsletterFormProps) {
  const [submitted, setSubmitted] = useState(false);
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
    reset,
  } = useForm<FormData>({ resolver: zodResolver(schema) });

  const onSubmit = async () => {
    await new Promise((r) => setTimeout(r, 800));
    setSubmitted(true);
    reset();
    setTimeout(() => setSubmitted(false), 4000);
  };

  if (submitted) {
    return (
      <div
        className={cn(
          "flex items-center gap-2 text-sm font-medium text-mustard",
          className
        )}
        role="status"
      >
        <CheckCircle size={18} aria-hidden="true" />
        You&apos;re on the list! Watch your inbox.
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      className={cn("flex flex-col gap-2 sm:flex-row", className)}
      aria-label="Newsletter signup"
    >
      <div className="flex-1">
        <label htmlFor={`newsletter-email-${variant}`} className="sr-only">
          Email address
        </label>
        <input
          id={`newsletter-email-${variant}`}
          type="email"
          placeholder="your@email.com"
          {...register("email")}
          className={cn(
            "w-full rounded-full border px-4 py-2.5 text-sm transition-colors focus:outline-none focus:ring-2 focus:ring-mustard",
            variant === "banner"
              ? "border-charcoal/20 bg-warm-white text-charcoal placeholder:text-charcoal/40"
              : "border-white/20 bg-white/5 text-warm-white placeholder:text-warm-white/40"
          )}
          aria-invalid={!!errors.email}
          aria-describedby={errors.email ? `newsletter-error-${variant}` : undefined}
        />
        {errors.email && (
          <p
            id={`newsletter-error-${variant}`}
            className="mt-1 text-xs text-crimson"
            role="alert"
          >
            {errors.email.message}
          </p>
        )}
      </div>
      <button
        type="submit"
        disabled={isSubmitting}
        className={cn(
          "inline-flex items-center justify-center gap-2 rounded-full px-5 py-2.5 text-sm font-semibold transition-all disabled:opacity-60",
          variant === "banner"
            ? "bg-saffron text-warm-white hover:bg-saffron/90"
            : "bg-mustard text-charcoal hover:bg-mustard/90"
        )}
      >
        <Send size={16} aria-hidden="true" />
        {isSubmitting ? "Joining..." : "Subscribe"}
      </button>
    </form>
  );
}
