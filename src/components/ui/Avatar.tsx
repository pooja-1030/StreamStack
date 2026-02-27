"use client";

import Image from "next/image";
import { cn } from "@/lib/utils";

type AvatarSize = "sm" | "md" | "lg";

interface AvatarProps {
  src?: string | null;
  alt?: string;
  size?: AvatarSize;
  fallback?: string; // First letter shown when no image
  className?: string;
}

const sizeMap: Record<AvatarSize, { container: string; text: string; px: number }> = {
  sm: { container: "h-8 w-8", text: "text-xs", px: 32 },
  md: { container: "h-10 w-10", text: "text-sm", px: 40 },
  lg: { container: "h-14 w-14", text: "text-lg", px: 56 },
};

export function Avatar({ src, alt = "Avatar", size = "md", fallback, className }: AvatarProps) {
  const { container, text, px } = sizeMap[size];

  if (src) {
    return (
      <div className={cn("relative overflow-hidden rounded-full", container, className)}>
        <Image src={src} alt={alt} width={px} height={px} className="object-cover" />
      </div>
    );
  }

  // Fallback: colored circle with initial
  const letter = (fallback ?? alt)?.[0]?.toUpperCase() ?? "?";
  return (
    <div
      className={cn(
        "flex items-center justify-center rounded-full bg-ss-primary text-white",
        container,
        text,
        className,
      )}
    >
      {letter}
    </div>
  );
}
