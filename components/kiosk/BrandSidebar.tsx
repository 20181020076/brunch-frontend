"use client";

import type { KioskCategory } from "@/types/kiosk";
import { CategoryNav } from "./CategoryNav";

type Props = {
  categories: KioskCategory[];
  selectedId: string;
  onSelect: (id: string) => void;
};

export function BrandSidebar({ categories, selectedId, onSelect }: Props) {
  return (
    <aside
      className="flex h-full min-h-0 w-[20vw] max-w-[22.5rem] shrink-0 flex-col border-r border-[var(--kiosk-line)] bg-[var(--kiosk-sidebar)]"
      style={{
        backgroundImage:
          "linear-gradient(180deg, color-mix(in srgb, var(--kiosk-bone) 40%, transparent) 0%, transparent 32%), linear-gradient(160deg, color-mix(in srgb, var(--kiosk-sage) 8%, var(--kiosk-sidebar)) 0%, var(--kiosk-sidebar) 55%)",
      }}
    >
      <header className="shrink-0 px-5 pb-4 pt-7">
        <p
          className="font-[family-name:var(--font-display)] text-3xl font-medium tracking-tight text-[var(--kiosk-ink)]"
          style={{ fontFamily: "var(--font-display), serif" }}
        >
          NOUR
        </p>
        <p className="mt-2 max-w-[13rem] text-sm leading-relaxed text-[var(--kiosk-muted)]">
          Fresh food, thoughtfully made.
        </p>
      </header>
      <CategoryNav
        categories={categories}
        selectedId={selectedId}
        onSelect={onSelect}
      />
    </aside>
  );
}
