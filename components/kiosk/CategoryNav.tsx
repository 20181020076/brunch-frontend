"use client";

import type { KioskCategory } from "@/types/kiosk";
import { CategoryNavItem } from "./CategoryNavItem";

type Props = {
  categories: KioskCategory[];
  selectedId: string;
  onSelect: (id: string) => void;
};

export function CategoryNav({ categories, selectedId, onSelect }: Props) {
  return (
    <nav
      className="kiosk-scroll flex min-h-0 flex-1 flex-col gap-2 overflow-y-auto overscroll-contain px-3 pb-6 pt-2"
      aria-label="Categorías del menú"
    >
      {categories.map((c) => (
        <CategoryNavItem
          key={c.id}
          category={c}
          active={c.id === selectedId}
          onSelect={onSelect}
        />
      ))}
    </nav>
  );
}
