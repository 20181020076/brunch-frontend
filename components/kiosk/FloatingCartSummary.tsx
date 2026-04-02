"use client";

import { formatEur } from "@/lib/format-currency";

type Props = {
  itemCount: number;
  totalCents: number;
};

export function FloatingCartSummary({ itemCount, totalCents }: Props) {
  return (
    <div
      className="pointer-events-auto absolute bottom-8 right-8 z-10 flex items-center gap-4 rounded-2xl border border-[var(--kiosk-line)] bg-[color-mix(in_srgb,var(--kiosk-bone)_92%,transparent)] px-5 py-4 shadow-[0_20px_50px_-20px_rgba(35,40,35,0.45)] backdrop-blur-md"
      role="status"
      aria-live="polite"
      aria-label="Resumen del carrito"
    >
      <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-[color-mix(in_srgb,var(--kiosk-sage)_16%,transparent)] text-[var(--kiosk-sage-deep)]">
        <svg
          className="h-6 w-6"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.6"
          aria-hidden
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M6 8h15l-1.5 9H7L6 8zm0 0L5 3H2"
          />
          <circle cx="9" cy="20" r="1" fill="currentColor" stroke="none" />
          <circle cx="18" cy="20" r="1" fill="currentColor" stroke="none" />
        </svg>
      </span>
      <div className="min-w-0 text-left">
        <p className="text-xs font-semibold uppercase tracking-wider text-[var(--kiosk-muted)]">
          Tu pedido
        </p>
        <p className="mt-0.5 text-sm font-medium text-[var(--kiosk-ink)]">
          {itemCount} {itemCount === 1 ? "artículo" : "artículos"}
        </p>
        <p className="text-lg font-semibold tabular-nums text-[var(--kiosk-ink)]">
          {formatEur(totalCents)}
        </p>
      </div>
    </div>
  );
}
