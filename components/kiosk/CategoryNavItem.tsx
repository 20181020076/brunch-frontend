"use client";

import type { KioskCategory } from "@/types/kiosk";
import { CategoryIcon } from "./icons";

type Props = {
  category: KioskCategory;
  active: boolean;
  onSelect: (id: string) => void;
};

export function CategoryNavItem({ category, active, onSelect }: Props) {
  return (
    <button
      type="button"
      onClick={() => onSelect(category.id)}
      className={[
        "flex w-full min-h-[6.75rem] flex-col items-center gap-2.5 rounded-2xl border px-4 py-4 text-center transition-all duration-300 ease-out",
        "active:scale-[0.98] motion-reduce:transition-none motion-reduce:active:scale-100",
        active
          ? "border-[color-mix(in_srgb,var(--kiosk-sage-deep)_55%,transparent)] bg-[color-mix(in_srgb,var(--kiosk-bone)_88%,var(--kiosk-sage)_12%)] shadow-[0_8px_28px_-12px_rgba(45,62,48,0.35)]"
          : "border-transparent bg-transparent hover:border-[var(--kiosk-line)] hover:bg-[color-mix(in_srgb,var(--kiosk-bone)_55%,transparent)]",
      ].join(" ")}
    >
      <span
        className={[
          "flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border transition-colors duration-300",
          active
            ? "border-[color-mix(in_srgb,var(--kiosk-terracotta)_45%,transparent)] bg-[color-mix(in_srgb,var(--kiosk-terracotta)_12%,transparent)] text-[var(--kiosk-sage-deep)]"
            : "border-[var(--kiosk-line)] bg-[color-mix(in_srgb,var(--kiosk-bone)_70%,transparent)] text-[var(--kiosk-olive)]",
        ].join(" ")}
      >
        <CategoryIcon name={category.icon} />
      </span>
      <span className="flex w-full min-w-0 flex-col items-center gap-0.5">
        <span
          className={[
            "block w-full truncate text-[1.05rem] font-semibold tracking-tight",
            active ? "text-[var(--kiosk-ink)]" : "text-[var(--kiosk-ink)]/85",
          ].join(" ")}
        >
          {category.name}
        </span>
      </span>
      <span
        className={[
          "h-2 w-2 shrink-0 rounded-full transition-opacity duration-300",
          active
            ? "bg-[var(--kiosk-terracotta)] opacity-100 shadow-[0_0_0_4px_color-mix(in_srgb,var(--kiosk-terracotta)_22%,transparent)]"
            : "opacity-0",
        ].join(" ")}
        aria-hidden
      />
    </button>
  );
}
