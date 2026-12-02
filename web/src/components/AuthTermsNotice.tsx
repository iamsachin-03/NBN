"use client";

import Link from "next/link";
import { useLocale } from "@/contexts/LocaleContext";

export function AuthTermsNotice() {
  const { t } = useLocale();

  return (
    <p className="mt-4 text-center text-xs text-gray-500">
      {t.auth.termsPrefix}{" "}
      <Link href="/terms" className="text-brand hover:underline">
        {t.pages.footer.terms}
      </Link>
      {" "}
      {t.auth.termsAnd}{" "}
      <Link href="/privacy" className="text-brand hover:underline">
        {t.pages.footer.privacy}
      </Link>
      .
    </p>
  );
}
