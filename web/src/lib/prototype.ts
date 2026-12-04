import { cookies } from "next/headers";

export const PROTOTYPE_COOKIE = "uttarbaat_prototype";

/** Server: use dummy/mock content instead of database. */
export async function isPrototypeMode(): Promise<boolean> {
  if (process.env.PROTOTYPE_MODE === "true") return true;
  // A hand-set cookie must not swap a production site to demo content.
  if (!isPrototypeToggleAllowed()) return false;
  const store = await cookies();
  return store.get(PROTOTYPE_COOKIE)?.value === "1";
}

export function isPrototypeToggleAllowed(): boolean {
  return (
    process.env.NODE_ENV === "development" ||
    process.env.NEXT_PUBLIC_ALLOW_PROTOTYPE_TOGGLE === "true"
  );
}
