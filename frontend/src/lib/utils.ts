import clsx, { type ClassValue } from "clsx";

/** Merge conditional class names. */
export function cn(...inputs: ClassValue[]): string {
  return clsx(inputs);
}

/** Format a price into GBP-style currency. */
export function formatPrice(value: number, currency = "£"): string {
  return `${currency}${value.toLocaleString("en-GB")}`;
}

/** Human-friendly duration, e.g. 90 -> "1h 30m". */
export function formatDuration(minutes: number): string {
  const h = Math.floor(minutes / 60);
  const m = minutes % 60;
  if (h === 0) return `${m} min`;
  if (m === 0) return `${h}h`;
  return `${h}h ${m}m`;
}

/** Format an ISO date into an editorial date string. */
export function formatDate(iso: string): string {
  return new Date(iso).toLocaleDateString("en-GB", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });
}

/** Split a string into words for staggered reveals. */
export function splitWords(text: string): string[] {
  return text.split(/(\s+)/).filter((w) => w.trim().length > 0);
}

/** Clamp a number between min and max. */
export function clamp(value: number, min: number, max: number): number {
  return Math.min(Math.max(value, min), max);
}

/** Linear interpolation. */
export function lerp(a: number, b: number, t: number): number {
  return a + (b - a) * t;
}

/** Zero-padded index. */
export function pad(n: number, width = 2): string {
  return String(n).padStart(width, "0");
}
