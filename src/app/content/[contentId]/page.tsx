import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ALL_CONTENT } from "@/lib/mock-data";
import { SITE_NAME, SITE_URL } from "@/lib/constants";
import { Button } from "@/components/ui/Button";
import { WatchlistButton } from "@/components/content/WatchlistButton";
import { ShareButton } from "@/components/content/ShareButton";
import { EpisodeList } from "@/components/content/EpisodeList";
import type { Metadata } from "next";

interface PageProps {
  params: Promise<{ contentId: string }>;
}

// Dynamic OG metadata for social sharing
export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { contentId } = await params;
  const item = ALL_CONTENT.find((c) => c.contentId === contentId);
  if (!item) return { title: "Not Found" };

  return {
    title: item.title,
    description: item.description,
    openGraph: {
      title: `${item.title} | ${SITE_NAME}`,
      description: item.description,
      images: [item.backdropUrl],
      url: `${SITE_URL}/content/${contentId}`,
      type: "video.movie",
    },
  };
}

export default async function ContentDetailPage({ params }: PageProps) {
  const { contentId } = await params;

  // In production: fetch from DynamoDB
  const item = ALL_CONTENT.find((c) => c.contentId === contentId);
  if (!item) notFound();

  return (
    <div>
      {/* Backdrop hero */}
      <div className="relative h-[50vh] w-full overflow-hidden md:h-[60vh]">
        <Image
          src={item.backdropUrl}
          alt={item.title}
          fill
          className="object-cover"
          priority
        />
        <div className="hero-gradient absolute inset-0" />
      </div>

      {/* Content info */}
      <div className="-mt-32 relative z-10 mx-auto max-w-5xl px-4 md:px-6 lg:px-8">
        <div className="flex flex-col gap-6 md:flex-row md:gap-8">
          {/* Poster */}
          <div className="relative hidden h-[300px] w-[200px] flex-shrink-0 overflow-hidden rounded-lg shadow-lg md:block">
            <Image src={item.posterUrl} alt={item.title} fill className="object-cover" />
          </div>

          {/* Details */}
          <div className="flex-1">
            {/* Genre badges */}
            <div className="flex flex-wrap gap-2">
              {item.genres.map((genre) => (
                <span
                  key={genre}
                  className="rounded-full bg-ss-primary/20 px-3 py-1 text-xs font-medium text-ss-primary"
                >
                  {genre}
                </span>
              ))}
            </div>

            <h1 className="mt-3 text-3xl font-bold md:text-4xl">{item.title}</h1>

            {/* Meta row */}
            <div className="mt-2 flex flex-wrap items-center gap-3 text-sm text-ss-text-muted">
              <span className="text-ss-accent font-semibold">{item.rating.toFixed(1)}/10</span>
              <span>{item.releaseYear}</span>
              <span className="capitalize">{item.type}</span>
              {item.type === "movie" && <span>{item.duration} min</span>}
              <span className="rounded bg-ss-surface px-2 py-0.5 text-xs font-medium uppercase">
                {item.tier}
              </span>
            </div>

            <p className="mt-4 text-ss-text-muted leading-relaxed">{item.description}</p>

            {/* Cast & Director */}
            {item.director && (
              <p className="mt-3 text-sm">
                <span className="text-ss-text-muted">Director:</span>{" "}
                <span className="text-ss-text">{item.director}</span>
              </p>
            )}
            {item.cast.length > 0 && (
              <p className="mt-1 text-sm">
                <span className="text-ss-text-muted">Cast:</span>{" "}
                <span className="text-ss-text">{item.cast.join(", ")}</span>
              </p>
            )}

            {/* Action buttons */}
            <div className="mt-6 flex flex-wrap items-center gap-3">
              <Link href={`/watch/${item.contentId}`}>
                <Button variant="accent" size="lg">
                  <PlayIcon /> <span className="ml-2">Play</span>
                </Button>
              </Link>
              <WatchlistButton contentId={item.contentId} />
              <ShareButton contentId={item.contentId} title={item.title} />
            </div>
          </div>
        </div>

        {/* Episodes (for series) */}
        {item.type === "series" && item.seasons && (
          <div className="mt-12">
            <h2 className="mb-4 text-2xl font-bold">Episodes</h2>
            <EpisodeList seasons={item.seasons} contentId={item.contentId} />
          </div>
        )}
      </div>

      <div className="h-16" />
    </div>
  );
}

function PlayIcon() {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
      <polygon points="5 3 19 12 5 21 5 3" />
    </svg>
  );
}
