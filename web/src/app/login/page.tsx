import { AuthForm } from "@/components/AuthForm";
import { AuthTermsNotice } from "@/components/AuthTermsNotice";
import { Suspense } from "react";

export const metadata = { title: "Login" };

export default function LoginPage() {
  return (
  <div>
    <Suspense fallback={<p className="text-stone-500">Loading…</p>}>
      <AuthForm mode="login" />
    </Suspense>
    <AuthTermsNotice />
  </div>
  );
}
