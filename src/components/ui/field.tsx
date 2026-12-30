import type { SelectHTMLAttributes } from "react";

export const FIELD = "mt-1 h-12 w-full rounded-md border border-line bg-card px-3 text-base text-ink focus-visible:outline-2 focus-visible:outline-accent";

export function SelectField({ label, children, ...props }: SelectHTMLAttributes<HTMLSelectElement> & { label: string }) {
  return (
    <label className="block text-sm font-semibold text-muted">
      {label}
      <select className={FIELD} {...props}>{children}</select>
    </label>
  );
}
