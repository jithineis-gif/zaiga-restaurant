"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { CheckCircle, Send } from "lucide-react";
import { cn } from "@/lib/utils";

const schema = z.object({
  name: z.string().min(2, "Name must be at least 2 characters"),
  email: z.string().email("Please enter a valid email"),
  subject: z.string().min(3, "Subject must be at least 3 characters"),
  message: z.string().min(10, "Message must be at least 10 characters").max(1000),
});

type FormData = z.infer<typeof schema>;

interface ContactFormProps {
  className?: string;
  light?: boolean;
}

export default function ContactForm({ className = "", light = false }: ContactFormProps) {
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
  };

  const inputClass = cn(
    "w-full rounded-xl border px-4 py-3 transition-colors focus:outline-none focus:ring-1",
    light
      ? "border-charcoal/20 bg-warm-white text-charcoal placeholder:text-charcoal/40 focus:border-saffron focus:ring-saffron"
      : "border-white/10 bg-white/5 text-warm-white placeholder:text-warm-white/30 focus:border-saffron focus:ring-saffron"
  );

  if (submitted) {
    return (
      <div className="rounded-2xl border border-mustard/30 bg-mustard/10 p-8 text-center" role="status">
        <CheckCircle className={cn("mx-auto", light ? "text-saffron" : "text-mustard")} size={48} />
        <h3 className={cn("mt-4 font-display text-2xl font-bold", light ? "text-charcoal" : "text-warm-white")}>
          Message Sent!
        </h3>
        <p className={cn("mt-2", light ? "text-charcoal/70" : "text-warm-white/70")}>
          We&apos;ll get back to you within 24 hours.
        </p>
        <button type="button" onClick={() => setSubmitted(false)} className="btn-primary mt-6">
          Send Another Message
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} className={cn("space-y-5", className)} aria-label="Contact form">
      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="contact-name" className="mb-1.5 block text-sm font-medium">Name *</label>
          <input id="contact-name" type="text" {...register("name")} className={inputClass} />
          {errors.name && <p className="mt-1 text-xs text-crimson" role="alert">{errors.name.message}</p>}
        </div>
        <div>
          <label htmlFor="contact-email" className="mb-1.5 block text-sm font-medium">Email *</label>
          <input id="contact-email" type="email" {...register("email")} className={inputClass} />
          {errors.email && <p className="mt-1 text-xs text-crimson" role="alert">{errors.email.message}</p>}
        </div>
      </div>
      <div>
        <label htmlFor="contact-subject" className="mb-1.5 block text-sm font-medium">Subject *</label>
        <input id="contact-subject" type="text" {...register("subject")} className={inputClass} />
        {errors.subject && <p className="mt-1 text-xs text-crimson" role="alert">{errors.subject.message}</p>}
      </div>
      <div>
        <label htmlFor="contact-message" className="mb-1.5 block text-sm font-medium">Message *</label>
        <textarea id="contact-message" rows={5} {...register("message")} className={inputClass} />
        {errors.message && <p className="mt-1 text-xs text-crimson" role="alert">{errors.message.message}</p>}
      </div>
      <button type="submit" disabled={isSubmitting} className="btn-primary inline-flex items-center gap-2">
        <Send size={16} />
        {isSubmitting ? "Sending..." : "Send Message"}
      </button>
    </form>
  );
}
