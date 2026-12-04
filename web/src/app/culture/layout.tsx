import type { ReactNode } from "react";
import { HeritageShell } from "@/components/heritage/HeritageNav";

export default function Layout({ children }: { children: ReactNode }) {
  return <HeritageShell>{children}</HeritageShell>;
}
