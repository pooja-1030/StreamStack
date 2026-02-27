import { HeroBanner } from "@/components/home/HeroBanner";
import { ContentRow } from "@/components/home/ContentRow";
import { FEATURED_CONTENT, getHomeRows } from "@/lib/mock-data";

export default function Home() {
  // In production these come from API routes / DynamoDB.
  // Server Components can fetch directly — no useEffect needed.
  const featured = FEATURED_CONTENT;
  const rows = getHomeRows();

  return (
    <>
      <HeroBanner items={featured} />

      <div className="space-y-2 pb-12">
        {rows.map((row) => (
          <ContentRow key={row.title} title={row.title} items={row.items} />
        ))}
      </div>
    </>
  );
}
