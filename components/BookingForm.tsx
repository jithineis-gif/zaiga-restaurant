"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { CheckCircle, Calendar, Clock, Users } from "lucide-react";
import { generateTimeSlots } from "@/lib/utils";
import { cn } from "@/lib/utils";

const schema = z.object({
  name: z.string().min(2, "Name must be at least 2 characters"),
  email: z.string().email("Please enter a valid email"),
  phone: z.string().min(10, "Please enter a valid phone number"),
  date: z.string().min(1, "Please select a date"),
  time: z.string().min(1, "Please select a time"),
  partySize: z.string().min(1, "Please select party size"),
  cuisinePreference: z.string().optional(),
  specialRequests: z.string().max(500, "Maximum 500 characters").optional(),
});

type FormData = z.infer<typeof schema>;

const timeSlots = generateTimeSlots();
const partySizes = Array.from({ length: 20 }, (_, i) => String(i + 1)).concat(["20+"]);

interface BookingFormProps {
  className?: string;
}

export default function BookingForm({ className = "" }: BookingFormProps) {
  const [submitted, setSubmitted] = useState(false);
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
    reset,
  } = useForm<FormData>({ resolver: zodResolver(schema) });

  const onSubmit = async (_data: FormData) => {
    await new Promise((r) => setTimeout(r, 1000));
    setSubmitted(true);
    reset();
  };

  if (submitted) {
    return (
      <div
        className="rounded-2xl border border-mustard/30 bg-mustard/10 p-8 text-center"
        role="status"
      >
        <CheckCircle className="mx-auto text-mustard" size={48} aria-hidden="true" />
        <h3 className="mt-4 font-display text-2xl font-bold text-warm-white">
          Reservation Confirmed!
        </h3>
        <p className="mt-2 text-warm-white/70">
          Thank you for booking with Zaiga. We&apos;ve sent a confirmation to your
          email. See you soon!
        </p>
        <button
          type="button"
          onClick={() => setSubmitted(false)}
          className="btn-primary mt-6"
        >
          Make Another Booking
        </button>
      </div>
    );
  }

  const inputClass =
    "w-full rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-warm-white placeholder:text-warm-white/30 transition-colors focus:border-saffron focus:outline-none focus:ring-1 focus:ring-saffron";

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      className={cn("space-y-5", className)}
      aria-label="Reservation form"
    >
      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="name" className="mb-1.5 block text-sm font-medium text-warm-white/80">
            Full Name *
          </label>
          <input id="name" type="text" {...register("name")} className={inputClass} aria-invalid={!!errors.name} />
          {errors.name && <p className="mt-1 text-xs text-crimson" role="alert">{errors.name.message}</p>}
        </div>
        <div>
          <label htmlFor="email" className="mb-1.5 block text-sm font-medium text-warm-white/80">
            Email *
          </label>
          <input id="email" type="email" {...register("email")} className={inputClass} aria-invalid={!!errors.email} />
          {errors.email && <p className="mt-1 text-xs text-crimson" role="alert">{errors.email.message}</p>}
        </div>
      </div>

      <div>
        <label htmlFor="phone" className="mb-1.5 block text-sm font-medium text-warm-white/80">
          Phone *
        </label>
        <input id="phone" type="tel" {...register("phone")} className={inputClass} aria-invalid={!!errors.phone} />
        {errors.phone && <p className="mt-1 text-xs text-crimson" role="alert">{errors.phone.message}</p>}
      </div>

      <div className="grid gap-5 sm:grid-cols-3">
        <div>
          <label htmlFor="date" className="mb-1.5 flex items-center gap-1.5 text-sm font-medium text-warm-white/80">
            <Calendar size={14} aria-hidden="true" /> Date *
          </label>
          <input
            id="date"
            type="date"
            {...register("date")}
            min={new Date().toISOString().split("T")[0]}
            className={inputClass}
            aria-invalid={!!errors.date}
          />
          {errors.date && <p className="mt-1 text-xs text-crimson" role="alert">{errors.date.message}</p>}
        </div>
        <div>
          <label htmlFor="time" className="mb-1.5 flex items-center gap-1.5 text-sm font-medium text-warm-white/80">
            <Clock size={14} aria-hidden="true" /> Time *
          </label>
          <select id="time" {...register("time")} className={inputClass} aria-invalid={!!errors.time}>
            <option value="">Select time</option>
            {timeSlots.map((slot) => (
              <option key={slot} value={slot} className="bg-charcoal">{slot}</option>
            ))}
          </select>
          {errors.time && <p className="mt-1 text-xs text-crimson" role="alert">{errors.time.message}</p>}
        </div>
        <div>
          <label htmlFor="partySize" className="mb-1.5 flex items-center gap-1.5 text-sm font-medium text-warm-white/80">
            <Users size={14} aria-hidden="true" /> Party Size *
          </label>
          <select id="partySize" {...register("partySize")} className={inputClass} aria-invalid={!!errors.partySize}>
            <option value="">Guests</option>
            {partySizes.map((size) => (
              <option key={size} value={size} className="bg-charcoal">{size} {size === "20+" ? "guests" : size === "1" ? "guest" : "guests"}</option>
            ))}
          </select>
          {errors.partySize && <p className="mt-1 text-xs text-crimson" role="alert">{errors.partySize.message}</p>}
        </div>
      </div>

      <div>
        <label htmlFor="cuisinePreference" className="mb-1.5 block text-sm font-medium text-warm-white/80">
          Cuisine Preference
        </label>
        <select id="cuisinePreference" {...register("cuisinePreference")} className={inputClass}>
          <option value="" className="bg-charcoal">No preference</option>
          <option value="indian" className="bg-charcoal">Indian 🍛</option>
          <option value="chinese" className="bg-charcoal">Chinese 🥡</option>
          <option value="burgers" className="bg-charcoal">Burgers 🍔</option>
          <option value="mixed" className="bg-charcoal">Mix of all three</option>
        </select>
      </div>

      <div>
        <label htmlFor="specialRequests" className="mb-1.5 block text-sm font-medium text-warm-white/80">
          Special Requests
        </label>
        <textarea
          id="specialRequests"
          rows={3}
          {...register("specialRequests")}
          placeholder="Allergies, celebrations, seating preferences..."
          className={inputClass}
          aria-invalid={!!errors.specialRequests}
        />
        {errors.specialRequests && <p className="mt-1 text-xs text-crimson" role="alert">{errors.specialRequests.message}</p>}
      </div>

      <button type="submit" disabled={isSubmitting} className="btn-primary w-full sm:w-auto">
        {isSubmitting ? "Booking..." : "Reserve Your Table"}
      </button>
    </form>
  );
}
