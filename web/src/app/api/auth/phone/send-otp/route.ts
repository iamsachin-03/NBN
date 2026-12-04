import { NextResponse } from "next/server";
import { limitByIp } from "@/lib/security/request";
import { z } from "zod";
import { otpDelivery, sendOtp } from "@/lib/auth/otp";

const schema = z.object({
  phone: z.string().min(10).max(15),
});

export async function POST(request: Request) {
  const limited = await limitByIp(request, "otp-send", 10, 3600);
  if (limited) return limited;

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
      devMode: otpDelivery() === "dev",
    });
  } catch (e) {
    if (e instanceof z.ZodError) {
      return NextResponse.json({ error: "Invalid phone" }, { status: 400 });
    }
    return NextResponse.json({ error: "Failed to send OTP" }, { status: 500 });
  }
}
