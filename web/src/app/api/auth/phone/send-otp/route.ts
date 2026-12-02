import { NextResponse } from "next/server";
import { z } from "zod";
import { sendOtp } from "@/lib/auth/otp";

const schema = z.object({
  phone: z.string().min(10).max(15),
});

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { phone } = schema.parse(body);
    const result = await sendOtp(phone);
    if (!result.ok) {
      return NextResponse.json({ error: result.error }, { status: 400 });
    }
    return NextResponse.json({
      ok: true,
      message: "OTP sent",
      devMode: process.env.OTP_DEV_MODE === "true",
    });
  } catch (e) {
    if (e instanceof z.ZodError) {
      return NextResponse.json({ error: "Invalid phone" }, { status: 400 });
    }
    return NextResponse.json({ error: "Failed to send OTP" }, { status: 500 });
  }
}
