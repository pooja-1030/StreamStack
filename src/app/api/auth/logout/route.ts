import { NextResponse } from "next/server";

export async function POST() {
  const res = NextResponse.json({ message: "Logged out" });
  res.cookies.delete("ss-access-token");
  res.cookies.delete("ss-id-token");
  res.cookies.delete("ss-refresh-token");
  res.cookies.delete("ss-profile");
  return res;
}
