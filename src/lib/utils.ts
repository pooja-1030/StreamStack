import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

/**
 * Combines clsx (conditional class joining) with tailwind-merge
 * (deduplicates conflicting Tailwind classes).
 *
 * Usage: cn("px-4 py-2", isActive && "bg-ss-primary", className)
 */
export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}
