import { unsubscribeAction } from "../actions";
import { TokenActionCard } from "../TokenActionCard";
import { resolveTokenPage, type TokenSearchParams } from "../token-page";

export const metadata = { title: "Unsubscribe", robots: { index: false } };

export default async function UnsubscribePage({ searchParams }: { searchParams: TokenSearchParams }) {
  const { token, view, areas } = await resolveTokenPage("unsubscribe", searchParams);
  return <TokenActionCard mode="unsubscribe" state={view} token={token} action={unsubscribeAction} areas={areas} />;
}
