import type { ReactNode } from "react";
import { t } from "@/lib/i18n";

export function EmptyState({ title, children }: { title: string; children?: ReactNode }) {
  return (
    <div className="rounded-lg border border-dashed border-line bg-card p-6 text-center">
      <p className="font-semibold">{title}</p>
      {children ? <div className="mt-2 text-sm text-muted">{children}</div> : null}
    </div>
  );
}

export function LoadingState() {
  return <p role="status" className="p-6 text-center text-sm text-muted">{t("Loading…")}</p>;
}
