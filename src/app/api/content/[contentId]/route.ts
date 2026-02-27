import { NextRequest, NextResponse } from "next/server";
import { ALL_CONTENT } from "@/lib/mock-data";

export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ contentId: string }> },
) {
  const { contentId } = await params;

  // In production: DynamoDB GetCommand with contentId as PK
  const item = ALL_CONTENT.find((c) => c.contentId === contentId);

  if (!item) {
    return NextResponse.json({ error: "Content not found" }, { status: 404 });
  }

  return NextResponse.json(item);
}
