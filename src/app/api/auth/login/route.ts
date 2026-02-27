import { NextRequest, NextResponse } from "next/server";
import { z } from "zod/v4";
import { signIn } from "@/lib/aws/cognito";

const schema = z.object({
  email: z.email(),
  password: z.string().min(1),
});

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { email, password } = schema.parse(body);

    const result = await signIn(email, password);
    const tokens = result.AuthenticationResult;

    if (!tokens?.AccessToken || !tokens?.IdToken) {
      return NextResponse.json({ error: "Authentication failed" }, { status: 401 });
    }

    // Set tokens in httpOnly cookies (prevents XSS — JS can't read them)
    const res = NextResponse.json({ message: "Login successful" });

    const cookieOptions = {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "lax" as const,
      path: "/",
      maxAge: 60 * 60, // 1 hour
    };

    res.cookies.set("ss-access-token", tokens.AccessToken, cookieOptions);
    res.cookies.set("ss-id-token", tokens.IdToken, cookieOptions);
    if (tokens.RefreshToken) {
      res.cookies.set("ss-refresh-token", tokens.RefreshToken, {
        ...cookieOptions,
        maxAge: 60 * 60 * 24 * 30, // 30 days
      });
    }

    return res;
  } catch (error: any) {
    const message = error?.name === "NotAuthorizedException"
      ? "Invalid email or password"
      : error?.name === "UserNotConfirmedException"
        ? "Please verify your email first"
        : error?.message ?? "Login failed";
    return NextResponse.json({ error: message }, { status: 401 });
  }
}
