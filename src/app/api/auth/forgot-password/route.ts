import { NextRequest, NextResponse } from "next/server";
import { z } from "zod/v4";
import { forgotPassword, confirmForgotPassword } from "@/lib/aws/cognito";

const requestSchema = z.object({
  email: z.email(),
});

const confirmSchema = z.object({
  email: z.email(),
  code: z.string().length(6),
  newPassword: z.string().min(8),
});

// POST: Request password reset code
export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { email } = requestSchema.parse(body);
    await forgotPassword(email);
    return NextResponse.json({ message: "Reset code sent to your email" });
  } catch (error: any) {
    return NextResponse.json(
      { error: error?.message ?? "Failed to send reset code" },
      { status: 400 },
    );
  }
}

// PUT: Confirm new password with code
export async function PUT(request: NextRequest) {
  try {
    const body = await request.json();
    const { email, code, newPassword } = confirmSchema.parse(body);
    await confirmForgotPassword(email, code, newPassword);
    return NextResponse.json({ message: "Password reset successfully" });
  } catch (error: any) {
    return NextResponse.json(
      { error: error?.message ?? "Password reset failed" },
      { status: 400 },
    );
  }
}
