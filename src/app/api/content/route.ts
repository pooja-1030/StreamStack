import { NextRequest, NextResponse } from "next/server";
import { ALL_CONTENT } from "@/lib/mock-data";

export async function GET(request: NextRequest) {
  const { searchParams } = request.nextUrl;
  const genre = searchParams.get("genre");
  const type = searchParams.get("type");
  const limit = parseInt(searchParams.get("limit") ?? "20", 10);
  const offset = parseInt(searchParams.get("offset") ?? "0", 10);

  let filtered = ALL_CONTENT;

  if (genre) {
    filtered = filtered.filter((c) => c.genres.includes(genre as any));
  }
  if (type) {
    filtered = filtered.filter((c) => c.type === type);
  }

  const paginated = filtered.slice(offset, offset + limit);

  return NextResponse.json({
    items: paginated,
    total: filtered.length,
    hasMore: offset + limit < filtered.length,
  });
}
