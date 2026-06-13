import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function formatPrice(price: number): string {
  return `£${price.toFixed(2)}`;
}

export function generateTimeSlots(): string[] {
  const slots: string[] = [];
  for (let hour = 12; hour <= 22; hour++) {
    for (const minute of [0, 30]) {
      if (hour === 22 && minute === 30) continue;
      const h = hour > 12 ? hour - 12 : hour;
      const ampm = hour >= 12 ? "pm" : "am";
      const m = minute === 0 ? "00" : "30";
      slots.push(`${h}:${m}${ampm}`);
    }
  }
  return slots;
}
