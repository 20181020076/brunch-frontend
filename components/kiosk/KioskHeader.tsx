import type { KioskCategory } from "@/types/kiosk";

type Props = {
  category: KioskCategory;
};

export function KioskHeader({ category }: Props) {
  return (
    <header className="shrink-0 border-b border-[var(--kiosk-line)] bg-[color-mix(in_srgb,var(--kiosk-bone)_75%,transparent)] px-8 pb-7 pt-8 backdrop-blur-sm">
      <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[var(--kiosk-muted)]">
        Menú
      </p>
      <h1
        className="mt-2 text-4xl font-medium tracking-tight text-[var(--kiosk-ink)] md:text-[2.75rem]"
        style={{ fontFamily: "var(--font-display), serif" }}
      >
        {category.name}
      </h1>
      <p className="mt-2 text-lg font-medium text-[var(--kiosk-sage-deep)]">
        {category.subtitle}
      </p>
      <p className="mt-4 max-w-3xl text-base leading-relaxed text-[var(--kiosk-muted)]">
        {category.description}
      </p>
    </header>
  );
}
