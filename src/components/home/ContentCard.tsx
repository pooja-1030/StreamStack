"use client";

import Image from "next/image";
import Link from "next/link";
import type { ContentItem } from "@/types/content";
import { cn } from "@/lib/utils";

interface ContentCardProps {
  item: ContentItem;
  className?: string;
}

export function ContentCard({ item, className }: ContentCardProps) {
  return (
    <Link
      href={`/content/${item.contentId}`}
      className={cn(
        "group relative flex-shrink-0 overflow-hidden rounded-lg transition-transform duration-300 hover:scale-105 hover:z-10",
        "w-[140px] sm:w-[160px] md:w-[180px] lg:w-[200px]",
        className,
      )}
    >
      {/* Poster */}
      <div className="relative aspect-[2/3] w-full overflow-hidden rounded-lg bg-ss-surface">
        <Image
          src={item.posterUrl}
          alt={item.title}
          fill
          className="object-cover transition-opacity duration-300 group-hover:opacity-80"
          sizes="(max-width: 640px) 140px, (max-width: 768px) 160px, (max-width: 1024px) 180px, 200px"
        />

        {/* Hover overlay */}
        <div className="absolute inset-0 flex flex-col justify-end bg-gradient-to-t from-black/90 via-black/30 to-transparent p-3 opacity-0 transition-opacity duration-300 group-hover:opacity-100">
          <h3 className="text-sm font-semibold leading-tight text-white">
            {item.title}
          </h3>
          <div className="mt-1 flex items-center gap-2 text-xs text-gray-300">
            <span className="text-ss-accent font-medium">{item.rating.toFixed(1)}</span>
            <span>{item.releaseYear}</span>
            <span className="capitalize">{item.type}</span>
          </div>
        </div>

        {/* Tier badge */}
        {item.tier === "premium" && (
          <span className="absolute right-1.5 top-1.5 rounded bg-ss-primary/90 px-1.5 py-0.5 text-[10px] font-bold uppercase text-white">
            Premium
          </span>
        )}
        {item.tier === "free" && (
          <span className="absolute right-1.5 top-1.5 rounded bg-ss-success/90 px-1.5 py-0.5 text-[10px] font-bold uppercase text-white">
            Free
          </span>
        )}
      </div>
    </Link>
  );
}
