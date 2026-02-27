import { NextResponse } from "next/server";
import { FEATURED_CONTENT } from "@/lib/mock-data";

export async function GET() {
  // In production, this fetches from DynamoDB using the featured-index GSI.
  // For now, return mock data.
  return NextResponse.json(FEATURED_CONTENT);
}
