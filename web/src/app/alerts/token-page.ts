import { findByToken } from "@/lib/alerts/subscriptions";
import type { TokenCardMode, TokenCardState } from "./TokenActionCard";

export type TokenSearchParams = Promise<{ token?: string; state?: string }>;

/** Works out what the confirm/unsubscribe card should show; the token itself is re-checked by the action. */
export async function resolveTokenPage(mode: TokenCardMode, searchParams: TokenSearchParams) {
  const { token = "", state } = await searchParams;
  const sub = await findByToken(token);
  const areas = sub ? (sub.districts.length ? sub.districts.join(" · ") : "North Bihar") : undefined;
  let view: TokenCardState;
  if (!sub || state === "invalid") view = "invalid";
  else if (state === "done") view = "done";
  else if (mode === "confirm" && sub.status === "ACTIVE") view = "done";
  else if (mode === "confirm" && sub.status === "UNSUBSCRIBED") view = "invalid";
  else if (mode === "unsubscribe" && sub.status === "UNSUBSCRIBED") view = "done";
  else view = "ask";
  return { token, view, areas };
}
