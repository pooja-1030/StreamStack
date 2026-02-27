import type { Genre } from "@/lib/constants";

export type ContentType = "movie" | "series";

export interface ContentItem {
  contentId: string;
  title: string;
  description: string;
  type: ContentType;
  genres: Genre[];
  releaseYear: number;
  rating: number; // 0–10
  duration: number; // minutes (for movies) or avg episode length (for series)
  posterUrl: string;
  backdropUrl: string;
  trailerUrl?: string;
  videoUrl?: string; // HLS manifest URL
  cast: string[];
  director: string;
  featured: boolean;
  tier: "free" | "basic" | "premium";
  seasons?: Season[];
  createdAt: string;
}

export interface Season {
  seasonNumber: number;
  episodes: Episode[];
}

export interface Episode {
  episodeNumber: number;
  title: string;
  description: string;
  duration: number; // minutes
  videoUrl: string;
  thumbnailUrl: string;
}

export interface WatchHistoryEntry {
  profileId: string;
  contentId: string;
  progress: number; // seconds watched
  duration: number; // total seconds
  updatedAt: string;
}

export interface WatchlistEntry {
  profileId: string;
  contentId: string;
  addedAt: string;
}
