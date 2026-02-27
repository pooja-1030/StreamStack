import { NextRequest, NextResponse } from "next/server";
import { z } from "zod/v4";
import { confirmSignUp } from "@/lib/aws/cognito";

const schema = z.object({
  email: z.email(),
  code: z.string().length(6),
});

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { email, code } = schema.parse(body);

    await confirmSignUp(email, code);

    return NextResponse.json({ message: "Email verified successfully" });
  } catch (error: any) {
    const message = error?.name === "CodeMismatchException"
      ? "Invalid verification code"
      : error?.message ?? "Verification failed";
    return NextResponse.json({ error: message }, { status: 400 });
  }
}
