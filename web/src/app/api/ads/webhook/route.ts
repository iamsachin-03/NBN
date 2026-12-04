import { createHmac } from "crypto";
import { NextResponse } from "next/server";
import { safeEqual } from "@/lib/security/request";
import { prisma, isDatabaseReady } from "@/lib/db/prisma";

function verifyWebhookSignature(body: string, signature: string): boolean {
  const secret = process.env.RAZORPAY_WEBHOOK_SECRET;
  if (!secret || !signature) return false;
  const expected = createHmac("sha256", secret).update(body).digest("hex");
  return safeEqual(expected, signature);
}

export async function POST(request: Request) {
  if (!(await isDatabaseReady())) {
    return NextResponse.json({ error: "Database unavailable" }, { status: 503 });
  }

  const body = await request.text();
  const signature = request.headers.get("x-razorpay-signature") ?? "";

  // Unsigned events could mark any campaign as paid, so a missing secret rejects everything.
  if (!verifyWebhookSignature(body, signature)) {
    return NextResponse.json({ error: "Invalid signature" }, { status: 401 });
  }

  let event;
  try {
    event = JSON.parse(body);
  } catch {
    return NextResponse.json({ error: "Invalid JSON" }, { status: 400 });
  }
  if (event.event === "payment.captured") {
    const orderId = event.payload?.payment?.entity?.order_id;
    if (orderId) {
      const campaign = await prisma.adCampaign.findFirst({
        where: { razorpayOrder: orderId },
      });
      if (campaign) {
        const tier = await prisma.adTierConfig.findUnique({
          where: { id: campaign.tier },
        });
        await prisma.adCampaign.update({
          where: { id: campaign.id },
          data: {
            active: true,
            amountPaid: tier?.price ?? campaign.amountPaid,
          },
        });
      }
    }
  }

  return NextResponse.json({ ok: true });
}
