import { Link } from "@tanstack/react-router";
import { t } from "@/lib/i18n";

export function Unavailable({ title, text }: { title?: string; text?: string }) {
  return (
    <div className="mt-8 rounded-2xl border border-dashed border-accent/40 bg-card p-6 text-center">
      <h2 className="text-2xl">{title ?? t("Not available yet")}</h2>
      <p className="mt-2 text-muted">{text ?? t("This content has not been added yet.")}</p>
      <Link to="/setup" className="mt-4 inline-block font-semibold text-accent">{t("Choose a learning path")} →</Link>
    </div>
  );
}
