import { NextRequest, NextResponse } from "next/server";
import { z } from "zod/v4";
import { docClient, TABLES } from "@/lib/aws/dynamodb";
import { QueryCommand, PutCommand, UpdateCommand, DeleteCommand } from "@aws-sdk/lib-dynamodb";
import { ulid } from "ulid";

// GET: List all profiles for a user
export async function GET(request: NextRequest) {
  const userId = request.headers.get("x-user-id");
  if (!userId) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const result = await docClient.send(
      new QueryCommand({
        TableName: TABLES.profiles,
        KeyConditionExpression: "userId = :uid",
        ExpressionAttributeValues: { ":uid": userId },
      }),
    );
    return NextResponse.json({ profiles: result.Items ?? [] });
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}

const createSchema = z.object({
  name: z.string().min(1).max(30),
  avatarUrl: z.string(),
  isKids: z.boolean().optional().default(false),
});

// POST: Create a new profile
export async function POST(request: NextRequest) {
  const userId = request.headers.get("x-user-id");
  if (!userId) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const body = await request.json();
    const { name, avatarUrl, isKids } = createSchema.parse(body);

    // Check max 5 profiles
    const existing = await docClient.send(
      new QueryCommand({
        TableName: TABLES.profiles,
        KeyConditionExpression: "userId = :uid",
        ExpressionAttributeValues: { ":uid": userId },
        Select: "COUNT",
      }),
    );
    if ((existing.Count ?? 0) >= 5) {
      return NextResponse.json({ error: "Maximum 5 profiles allowed" }, { status: 400 });
    }

    const profile = {
      userId,
      profileId: ulid(),
      name,
      avatarUrl,
      isKids,
      createdAt: new Date().toISOString(),
    };

    await docClient.send(
      new PutCommand({ TableName: TABLES.profiles, Item: profile }),
    );

    return NextResponse.json({ profile }, { status: 201 });
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 400 });
  }
}

const updateSchema = z.object({
  profileId: z.string(),
  name: z.string().min(1).max(30).optional(),
  avatarUrl: z.string().optional(),
});

// PUT: Update a profile
export async function PUT(request: NextRequest) {
  const userId = request.headers.get("x-user-id");
  if (!userId) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const body = await request.json();
    const { profileId, name, avatarUrl } = updateSchema.parse(body);

    const updates: string[] = [];
    const values: Record<string, any> = {};

    if (name) {
      updates.push("#n = :name");
      values[":name"] = name;
    }
    if (avatarUrl) {
      updates.push("avatarUrl = :avatar");
      values[":avatar"] = avatarUrl;
    }

    if (updates.length === 0) {
      return NextResponse.json({ error: "No fields to update" }, { status: 400 });
    }

    await docClient.send(
      new UpdateCommand({
        TableName: TABLES.profiles,
        Key: { userId, profileId },
        UpdateExpression: `SET ${updates.join(", ")}`,
        ExpressionAttributeValues: values,
        ...(name ? { ExpressionAttributeNames: { "#n": "name" } } : {}),
      }),
    );

    return NextResponse.json({ message: "Profile updated" });
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 400 });
  }
}

// DELETE: Remove a profile
export async function DELETE(request: NextRequest) {
  const userId = request.headers.get("x-user-id");
  if (!userId) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const { searchParams } = request.nextUrl;
  const profileId = searchParams.get("profileId");

  if (!profileId) {
    return NextResponse.json({ error: "profileId required" }, { status: 400 });
  }

  try {
    await docClient.send(
      new DeleteCommand({
        TableName: TABLES.profiles,
        Key: { userId, profileId },
      }),
    );
    return NextResponse.json({ message: "Profile deleted" });
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}
