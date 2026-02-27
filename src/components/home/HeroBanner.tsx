"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState, useCallback } from "react";
import type { ContentItem } from "@/types/content";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/Button";
import { Skeleton } from "@/components/ui/Skeleton";

const INTERVAL_MS = 8000; // Auto-rotate every 8 seconds

interface HeroBannerProps {
  items: ContentItem[];
}

export function HeroBanner({ items }: HeroBannerProps) {
  const [current, setCurrent] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  const next = useCallback(() => {
    setCurrent((prev) => (prev + 1) % items.length);
  }, [items.length]);

  // Auto-rotation with cleanup
  useEffect(() => {
    if (isPaused || items.length <= 1) return;
    const timer = setInterval(next, INTERVAL_MS);
    return () => clearInterval(timer);
  }, [isPaused, next, items.length]);

  if (items.length === 0) {
    return <Skeleton className="h-[70vh] w-full" />;
  }

  const item = items[current];

  return (
    <section
      className="relative h-[70vh] w-full overflow-hidden"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
    >
      {/* Backdrop image */}
      {items.map((slide, i) => (
        <div
          key={slide.contentId}
          className={cn(
            "absolute inset-0 transition-opacity duration-1000",
            i === current ? "opacity-100" : "opacity-0",
          )}
        >
          <Image
            src={slide.backdropUrl}
            alt={slide.title}
            fill
            className="object-cover"
            priority={i === 0}
          />
        </div>
      ))}

      {/* Gradient overlay */}
      <div className="hero-gradient absolute inset-0" />

      {/* Content overlay */}
      <div className="absolute bottom-0 left-0 right-0 p-6 md:p-12 lg:p-16">
        <div className="max-w-2xl">
          {/* Genre badges */}
          <div className="mb-3 flex gap-2">
            {item.genres.map((genre) => (
              <span
                key={genre}
                className="rounded-full bg-ss-primary/20 px-3 py-1 text-xs font-medium text-ss-primary"
              >
                {genre}
              </span>
            ))}
            <span className="rounded-full bg-ss-surface/50 px-3 py-1 text-xs font-medium text-ss-text-muted">
              {item.releaseYear}
            </span>
          </div>

          {/* Title */}
          <h2 className="text-3xl font-bold leading-tight md:text-5xl">
            {item.title}
          </h2>

          {/* Description */}
          <p className="mt-3 line-clamp-3 max-w-lg text-sm text-ss-text-muted md:text-base">
            {item.description}
          </p>

          {/* CTA buttons */}
          <div className="mt-6 flex gap-3">
            <Link href={`/watch/${item.contentId}`}>
              <Button variant="accent" size="lg">
                <PlayIcon />
                <span className="ml-2">Play</span>
              </Button>
            </Link>
            <Link href={`/content/${item.contentId}`}>
              <Button variant="secondary" size="lg">
                <InfoIcon />
                <span className="ml-2">More Info</span>
              </Button>
            </Link>
          </div>
        </div>
      </div>

      {/* Progress dots */}
      <div className="absolute bottom-4 right-6 flex gap-2 md:right-12">
        {items.map((_, i) => (
          <button
            key={i}
            onClick={() => setCurrent(i)}
            aria-label={`Go to slide ${i + 1}`}
            className={cn(
              "h-2 rounded-full transition-all",
              i === current
                ? "w-8 bg-ss-primary"
                : "w-2 bg-ss-text-muted/40 hover:bg-ss-text-muted",
            )}
          />
        ))}
      </div>
    </section>
  );
}

function PlayIcon() {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
      <polygon points="5 3 19 12 5 21 5 3" />
    </svg>
  );
}

function InfoIcon() {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="12" cy="12" r="10" />
      <line x1="12" y1="16" x2="12" y2="12" />
      <line x1="12" y1="8" x2="12.01" y2="8" />
    </svg>
  );
}
