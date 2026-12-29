import type { ReactNode } from "react";
import { language } from "@/core/languages/registry";
import { cn } from "@/lib/cn";

/** Text of one language, with the right direction so Persian and Arabic display correctly. */
export function Lang({ code, className, children }: { code: string; className?: string; children: ReactNode }) {
  const { dir } = language(code);
  return (
    <span lang={code} dir={dir} className={cn("block text-start", className)}>
      {children}
    </span>
  );
}
