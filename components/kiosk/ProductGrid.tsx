import type { KioskProduct } from "@/types/kiosk";
import { ProductCard } from "./ProductCard";

type Props = {
  products: KioskProduct[];
};

export function ProductGrid({ products }: Props) {
  if (products.length === 0) {
    return (
      <div className="flex min-h-[40vh] flex-col items-center justify-center rounded-3xl border border-dashed border-[var(--kiosk-line)] bg-[color-mix(in_srgb,var(--kiosk-bone)_50%,transparent)] px-8 py-16 text-center">
        <p className="text-lg font-medium text-[var(--kiosk-ink)]">
          Pronto en esta categoría
        </p>
        <p className="mt-2 max-w-md text-base text-[var(--kiosk-muted)]">
          Estamos ampliando la carta. Elige otra sección del menú.
        </p>
      </div>
    );
  }

  return (
    <ul className="grid grid-cols-1 gap-6 sm:grid-cols-2 xl:grid-cols-3 2xl:grid-cols-3">
      {products.map((p, i) => (
        <li key={p.id} className="min-w-0">
          <ProductCard product={p} priority={i < 3} />
        </li>
      ))}
    </ul>
  );
}
