"use client";

import Image from "next/image";
import Link from "next/link";
import type { Season } from "@/types/content";

interface EpisodeListProps {
  seasons: Season[];
  contentId: string;
}

export function EpisodeList({ seasons, contentId }: EpisodeListProps) {
  if (seasons.length === 0) return null;

  return (
    <div className="space-y-6">
      {seasons.map((season) => (
        <div key={season.seasonNumber}>
          <h3 className="mb-3 text-lg font-semibold">Season {season.seasonNumber}</h3>
          <div className="space-y-3">
            {season.episodes.map((ep) => (
              <Link
                key={ep.episodeNumber}
                href={`/watch/${contentId}?s=${season.seasonNumber}&e=${ep.episodeNumber}`}
                className="flex gap-4 rounded-lg border border-ss-border bg-ss-card p-3 transition-colors hover:border-ss-primary"
              >
                {/* Thumbnail */}
                <div className="relative h-20 w-36 flex-shrink-0 overflow-hidden rounded-md bg-ss-surface">
                  {ep.thumbnailUrl && (
                    <Image src={ep.thumbnailUrl} alt={ep.title} fill className="object-cover" />
                  )}
                  <div className="absolute inset-0 flex items-center justify-center bg-black/30">
                    <PlayIcon />
                  </div>
                </div>

                {/* Info */}
                <div className="flex-1">
                  <div className="flex items-baseline gap-2">
                    <span className="text-sm font-medium text-ss-text-muted">
                      E{ep.episodeNumber}
                    </span>
                    <span className="font-semibold">{ep.title}</span>
                  </div>
                  <p className="mt-1 line-clamp-2 text-sm text-ss-text-muted">
                    {ep.description}
                  </p>
                  <span className="mt-1 text-xs text-ss-text-muted">{ep.duration} min</span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}

function PlayIcon() {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="white" opacity="0.9">
      <polygon points="5 3 19 12 5 21 5 3" />
    </svg>
  );
}
