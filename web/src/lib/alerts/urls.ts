import { SITE_URL } from "@/lib/brand";

/** Links inside messages must be absolute; NEXT_PUBLIC_SITE_URL points them at the public host. */
export function absoluteUrl(path: string): string {
  return new URL(path, SITE_URL).toString();
}
