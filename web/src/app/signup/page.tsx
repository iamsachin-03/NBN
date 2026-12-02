"use client";

import { Suspense } from "react";
import { AuthForm } from "@/components/AuthForm";
import { AuthTermsNotice } from "@/components/AuthTermsNotice";

export default function SignupPage() {
  return (
    <div>
      <Suspense fallback={<p className="text-stone-500">Loading…</p>}>
        <AuthForm mode="signup" />
      </Suspense>
      <AuthTermsNotice />
    </div>
  );
}
