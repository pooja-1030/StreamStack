import { NextRequest, NextResponse } from "next/server";
import { docClient, TABLES } from "@/lib/aws/dynamodb";
import { PutCommand, GetCommand } from "@aws-sdk/lib-dynamodb";

// GET: Get watch progress for a specific content
export async function GET(request: NextRequest) {
  const profileId = request.cookies.get("ss-profile")?.value;
  const contentId = request.nextUrl.searchParams.get("contentId");

  if (!profileId || !contentId) {
    return NextResponse.json({ progress: 0 });
  }

  try {
    const result = await docClient.send(
      new GetCommand({
        TableName: TABLES.watchHistory,
        Key: { profileId, contentId },
      }),
    );

    return NextResponse.json({
      progress: result.Item?.progress ?? 0,
      duration: result.Item?.duration ?? 0,
    });
  } catch {
    return NextResponse.json({ progress: 0 });
  }
}

// POST: Save watch progress (called every 10s from the player)
export async function POST(request: NextRequest) {
  const profileId = request.cookies.get("ss-profile")?.value;
  if (!profileId) {
    return NextResponse.json({ error: "No profile" }, { status: 400 });
  }

  try {
    const { contentId, progress, duration } = await request.json();

    await docClient.send(
      new PutCommand({
        TableName: TABLES.watchHistory,
        Item: {
          profileId,
          contentId,
          progress: Math.floor(progress),
          duration: Math.floor(duration),
          updatedAt: new Date().toISOString(),
        },
      }),
    );

    return NextResponse.json({ message: "Progress saved" });
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}
