import { DynamoDBClient } from "@aws-sdk/client-dynamodb";
import { DynamoDBDocumentClient } from "@aws-sdk/lib-dynamodb";

const client = new DynamoDBClient({
  region: process.env.AWS_REGION ?? "ap-south-1",
});

// DynamoDBDocumentClient simplifies working with items:
// - Automatically marshals JS objects to DynamoDB's AttributeValue format
// - Converts DynamoDB responses back to plain JS objects
export const docClient = DynamoDBDocumentClient.from(client, {
  marshallOptions: { removeUndefinedValues: true },
});

// ─── Table Names ───
export const TABLES = {
  profiles: "streamstack_profiles",
  content: "streamstack_content",
  watchlists: "streamstack_watchlists",
  watchHistory: "streamstack_watch_history",
  subscriptions: "streamstack_subscriptions",
  notifications: "streamstack_notifications",
  recommendations: "streamstack_recommendations",
} as const;
