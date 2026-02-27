import { NextRequest, NextResponse } from "next/server";
import { z } from "zod/v4";
import { signUp } from "@/lib/aws/cognito";

const schema = z.object({
  email: z.email(),
  password: z.string().min(8),
  name: z.string().min(1),
});

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { email, password, name } = schema.parse(body);

    const result = await signUp(email, password, name);

    return NextResponse.json({
      message: "Verification code sent to your email",
      userSub: result.UserSub,
    });
  } catch (error: any) {
    const message = error?.name === "UsernameExistsException"
      ? "An account with this email already exists"
      : error?.message ?? "Signup failed";
    return NextResponse.json({ error: message }, { status: 400 });
  }
}
