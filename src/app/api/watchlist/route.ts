import { NextRequest, NextResponse } from "next/server";
import { docClient, TABLES } from "@/lib/aws/dynamodb";
import { PutCommand, DeleteCommand, QueryCommand } from "@aws-sdk/lib-dynamodb";

// GET: Get user's watchlist
export async function GET(request: NextRequest) {
  const profileId = request.cookies.get("ss-profile")?.value;
  if (!profileId) {
    return NextResponse.json({ items: [] });
  }

  try {
    const result = await docClient.send(
      new QueryCommand({
        TableName: TABLES.watchlists,
        KeyConditionExpression: "profileId = :pid",
        ExpressionAttributeValues: { ":pid": profileId },
      }),
    );
    return NextResponse.json({ items: result.Items ?? [] });
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}

// POST: Add to watchlist
export async function POST(request: NextRequest) {
  const profileId = request.cookies.get("ss-profile")?.value;
  if (!profileId) {
    return NextResponse.json({ error: "Select a profile first" }, { status: 400 });
  }

  try {
    const { contentId } = await request.json();
    await docClient.send(
      new PutCommand({
        TableName: TABLES.watchlists,
        Item: {
          profileId,
          contentId,
          addedAt: new Date().toISOString(),
        },
      }),
    );
    return NextResponse.json({ message: "Added to watchlist" });
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}

// DELETE: Remove from watchlist
export async function DELETE(request: NextRequest) {
  const profileId = request.cookies.get("ss-profile")?.value;
  if (!profileId) {
    return NextResponse.json({ error: "Select a profile first" }, { status: 400 });
  }

  const contentId = request.nextUrl.searchParams.get("contentId");
  if (!contentId) {
    return NextResponse.json({ error: "contentId required" }, { status: 400 });
  }

  try {
    await docClient.send(
      new DeleteCommand({
        TableName: TABLES.watchlists,
        Key: { profileId, contentId },
      }),
    );
    return NextResponse.json({ message: "Removed from watchlist" });
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}
