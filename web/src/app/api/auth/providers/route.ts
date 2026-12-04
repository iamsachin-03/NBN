import { NextResponse } from "next/server";
import { otpDelivery } from "@/lib/auth/otp";

export async function GET() {
  const googleEnabled = Boolean(
    process.env.GOOGLE_CLIENT_ID?.trim() &&
      process.env.GOOGLE_CLIENT_SECRET?.trim()
  );

  return NextResponse.json({
    google: googleEnabled,
    phone: otpDelivery() !== "unavailable",
  });
}
