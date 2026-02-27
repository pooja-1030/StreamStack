import { NextRequest, NextResponse } from "next/server";
import { getUser } from "@/lib/aws/cognito";

export async function GET(request: NextRequest) {
  const accessToken = request.cookies.get("ss-access-token")?.value;

  if (!accessToken) {
    return NextResponse.json({ user: null }, { status: 401 });
  }

  try {
    const result = await getUser(accessToken);
    const attrs = Object.fromEntries(
      (result.UserAttributes ?? []).map((a) => [a.Name, a.Value]),
    );

    return NextResponse.json({
      user: {
        username: result.Username,
        email: attrs.email,
        name: attrs.name,
        emailVerified: attrs.email_verified === "true",
        sub: attrs.sub,
      },
    });
  } catch {
    return NextResponse.json({ user: null }, { status: 401 });
  }
}
