import Image from "next/image";
import type { KioskProduct } from "@/types/kiosk";
import { formatEur } from "@/lib/format-currency";

type Props = {
  product: KioskProduct;
  priority?: boolean;
};

const badgeStyles: Record<string, string> = {
  "High protein":
    "border-[color-mix(in_srgb,var(--kiosk-sage-deep)_35%,transparent)] bg-[color-mix(in_srgb,var(--kiosk-sage)_14%,transparent)] text-[var(--kiosk-sage-deep)]",
  "Low sugar":
    "border-[color-mix(in_srgb,var(--kiosk-gold)_40%,transparent)] bg-[color-mix(in_srgb,var(--kiosk-gold)_12%,transparent)] text-[color-mix(in_srgb,var(--kiosk-ink)_55%,var(--kiosk-gold))]",
  Fresh:
    "border-[color-mix(in_srgb,var(--kiosk-sage)_45%,transparent)] bg-[color-mix(in_srgb,var(--kiosk-sage)_10%,transparent)] text-[var(--kiosk-sage-deep)]",
  Vegan:
    "border-[color-mix(in_srgb,var(--kiosk-olive)_35%,transparent)] bg-[color-mix(in_srgb,var(--kiosk-olive)_12%,transparent)] text-[var(--kiosk-olive)]",
  Bestseller:
    "border-[color-mix(in_srgb,var(--kiosk-terracotta)_45%,transparent)] bg-[color-mix(in_srgb,var(--kiosk-terracotta)_14%,transparent)] text-[color-mix(in_srgb,var(--kiosk-ink)_40%,var(--kiosk-terracotta))]",
};

export function ProductCard({ product, priority }: Props) {
  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-[1.75rem] border border-[var(--kiosk-line)] bg-[var(--kiosk-bone)] shadow-[0_16px_40px_-28px_rgba(35,40,35,0.35)] transition-[transform,box-shadow] duration-300 ease-out active:scale-[0.99] motion-reduce:transition-none motion-reduce:active:scale-100">
      <div className="relative aspect-[4/3] w-full overflow-hidden bg-[var(--kiosk-beige)]">
        <Image
          src={product.imageUrl}
          alt={product.imageAlt}
          fill
          priority={priority}
          sizes="(max-width: 1024px) 50vw, 33vw"
          className="object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03] motion-reduce:group-hover:scale-100"
        />
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[color-mix(in_srgb,var(--kiosk-ink)_35%,transparent)] via-transparent to-transparent opacity-40" />
      </div>
      <div className="flex flex-1 flex-col gap-3 p-5 md:p-6">
        {product.badges && product.badges.length > 0 ? (
          <ul className="flex flex-wrap gap-2">
            {product.badges.map((b) => (
              <li
                key={b}
                className={[
                  "rounded-full border px-3 py-1 text-[0.7rem] font-semibold uppercase tracking-wider",
                  badgeStyles[b] ??
                    "border-[var(--kiosk-line)] bg-[color-mix(in_srgb,var(--kiosk-bone)_50%,transparent)] text-[var(--kiosk-muted)]",
                ].join(" ")}
              >
                {b}
              </li>
            ))}
          </ul>
        ) : null}
        <div className="min-h-0 flex-1">
          <h3 className="text-xl font-semibold leading-snug tracking-tight text-[var(--kiosk-ink)] md:text-[1.35rem]">
            {product.name}
          </h3>
          <p className="mt-2 line-clamp-3 text-base leading-relaxed text-[var(--kiosk-muted)]">
            {product.description}
          </p>
        </div>
        <div className="flex flex-wrap items-center justify-between gap-4 pt-1">
          <p className="text-2xl font-semibold tabular-nums tracking-tight text-[var(--kiosk-ink)]">
            {formatEur(product.priceCents)}
          </p>
          <button
            type="button"
            className="min-h-[3.25rem] min-w-[8.5rem] rounded-2xl bg-[var(--kiosk-sage-deep)] px-6 text-base font-semibold text-white shadow-[0_12px_28px_-14px_rgba(45,62,48,0.55)] transition-[transform,filter] duration-200 active:scale-[0.97] active:brightness-95 motion-reduce:transition-none motion-reduce:active:scale-100"
          >
            Agregar
          </button>
        </div>
      </div>
    </article>
  );
}
