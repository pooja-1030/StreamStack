// ─── StreamStack Brand Constants ───

export const SITE_NAME = "StreamStack";
export const SITE_DESCRIPTION =
  "Stream unlimited movies, series, and originals. Start watching today.";
export const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000";

// Navigation links
export const NAV_LINKS = [
  { label: "Home", href: "/" },
  { label: "Movies", href: "/browse/movies" },
  { label: "Series", href: "/browse/series" },
  { label: "My List", href: "/my-list" },
] as const;

// Subscription plans
export const PLANS = {
  free: { name: "Free", price: 0, maxScreens: 1, maxProfiles: 1, quality: "480p", ads: true },
  basic: { name: "Basic", price: 149, maxScreens: 2, maxProfiles: 3, quality: "720p", ads: false },
  premium: { name: "Premium", price: 499, maxScreens: 4, maxProfiles: 5, quality: "4K", ads: false },
} as const;

// Content genres
export const GENRES = [
  "Action",
  "Comedy",
  "Drama",
  "Horror",
  "Romance",
  "Sci-Fi",
  "Thriller",
  "Documentary",
  "Animation",
  "Fantasy",
] as const;

export type Genre = (typeof GENRES)[number];
export type PlanKey = keyof typeof PLANS;
