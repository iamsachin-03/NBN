import { NextResponse } from "next/server";

export async function GET() {
  const googleEnabled = Boolean(
    process.env.GOOGLE_CLIENT_ID?.trim() &&
      process.env.GOOGLE_CLIENT_SECRET?.trim()
  );

  return NextResponse.json({
    google: googleEnabled,
    phone: process.env.OTP_DEV_MODE === "true" || Boolean(process.env.SMS_PROVIDER),
  });
}
