import { confirmAction } from "../actions";
import { TokenActionCard } from "../TokenActionCard";
import { resolveTokenPage, type TokenSearchParams } from "../token-page";

export const metadata = { title: "Confirm alerts", robots: { index: false } };

export default async function ConfirmAlertsPage({ searchParams }: { searchParams: TokenSearchParams }) {
  const { token, view, areas } = await resolveTokenPage("confirm", searchParams);
  return <TokenActionCard mode="confirm" state={view} token={token} action={confirmAction} areas={areas} />;
}
