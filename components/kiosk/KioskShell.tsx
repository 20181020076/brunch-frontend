"use client";

import { useMemo, useState } from "react";
import type { KioskCategory, KioskProduct } from "@/types/kiosk";
import { BrandSidebar } from "./BrandSidebar";
import { FeaturedHero } from "./FeaturedHero";
import { FloatingCartSummary } from "./FloatingCartSummary";
import { KioskHeader } from "./KioskHeader";
import { ProductGrid } from "./ProductGrid";

type Props = {
  categories: KioskCategory[];
  products: KioskProduct[];
};

const MOCK_CART_ITEMS = 3;
const MOCK_CART_TOTAL_CENTS = 2450;

export function KioskShell({ categories, products }: Props) {
  const [selectedId, setSelectedId] = useState<string>(categories[0]?.id ?? "");

  const activeCategory = useMemo(
    () => categories.find((c) => c.id === selectedId) ?? categories[0],
    [categories, selectedId],
  );

  const filteredProducts = useMemo(
    () => products.filter((p) => p.categoryId === activeCategory?.id),
    [products, activeCategory?.id],
  );

  const showFeaturedHero = activeCategory?.slug === "destacados";

  if (!activeCategory) {
    return null;
  }

  return (
    <div className="fixed inset-0 z-0 flex h-[100dvh] w-full overflow-hidden bg-[var(--kiosk-cream)] text-[var(--kiosk-ink)]">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 opacity-[0.55]"
        style={{
          backgroundImage:
            "radial-gradient(ellipse 120% 80% at 100% 0%, color-mix(in srgb, var(--kiosk-sage) 12%, transparent), transparent 50%), radial-gradient(ellipse 90% 60% at 0% 100%, color-mix(in srgb, var(--kiosk-terracotta) 10%, transparent), transparent 45%)",
        }}
      />
      <div className="relative z-[1] flex min-h-0 min-w-0 flex-1">
        <BrandSidebar
          categories={categories}
          selectedId={activeCategory.id}
          onSelect={setSelectedId}
        />
        <main className="relative flex min-h-0 min-w-0 flex-1 flex-col bg-[color-mix(in_srgb,var(--kiosk-bone)_55%,var(--kiosk-cream))]">
          <KioskHeader category={activeCategory} />
          <div className="kiosk-scroll relative min-h-0 flex-1 overflow-y-auto overscroll-contain">
            {showFeaturedHero ? <FeaturedHero /> : null}
            <div
              key={activeCategory.id}
              className="animate-kiosk-fade px-8 pb-32 pt-6 md:pb-36"
            >
              <ProductGrid products={filteredProducts} />
            </div>
          </div>
          <FloatingCartSummary
            itemCount={MOCK_CART_ITEMS}
            totalCents={MOCK_CART_TOTAL_CENTS}
          />
        </main>
      </div>
    </div>
  );
}
