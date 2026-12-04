"use server";

import { redirect } from "next/navigation";
import { confirmSubscription, unsubscribe } from "@/lib/alerts/subscriptions";

export async function confirmAction(formData: FormData) {
  const token = String(formData.get("token") ?? "");
  const sub = await confirmSubscription(token);
  redirect(`/alerts/confirm?token=${encodeURIComponent(token)}&state=${sub ? "done" : "invalid"}`);
}

export async function unsubscribeAction(formData: FormData) {
  const token = String(formData.get("token") ?? "");
  const sub = await unsubscribe(token);
  redirect(`/alerts/unsubscribe?token=${encodeURIComponent(token)}&state=${sub ? "done" : "invalid"}`);
}
