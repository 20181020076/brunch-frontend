export function FeaturedHero() {
  return (
    <div className="relative mx-8 mt-6 overflow-hidden rounded-3xl border border-[var(--kiosk-line)] bg-[var(--kiosk-bone)] shadow-[0_20px_50px_-24px_rgba(45,62,48,0.25)]">
      <div
        className="absolute inset-0 opacity-90"
        style={{
          background:
            "radial-gradient(ellipse 80% 120% at 20% 20%, color-mix(in srgb, var(--kiosk-sage) 22%, transparent), transparent 55%), radial-gradient(ellipse 70% 100% at 90% 60%, color-mix(in srgb, var(--kiosk-terracotta) 18%, transparent), transparent 50%), linear-gradient(135deg, color-mix(in srgb, var(--kiosk-beige) 90%, white), var(--kiosk-bone))",
        }}
      />
      <div className="relative flex flex-col gap-4 px-8 py-10 md:flex-row md:items-center md:justify-between md:py-12">
        <div className="max-w-xl">
          <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[var(--kiosk-sage-deep)]">
            Bienvenido
          </p>
          <h2
            className="mt-3 text-3xl font-medium tracking-tight text-[var(--kiosk-ink)] md:text-4xl"
            style={{ fontFamily: "var(--font-display), serif" }}
          >
            Cocina viva, ingredientes visibles
          </h2>
          <p className="mt-3 text-base leading-relaxed text-[var(--kiosk-muted)]">
            Elige con calma. Todo está cocinado hoy, con aceites nobles, menos
            azúcar añadida y el respeto al producto como regla.
          </p>
        </div>
        <div className="flex shrink-0 flex-wrap gap-3 md:flex-col md:items-end">
          <span className="rounded-full border border-[var(--kiosk-line)] bg-[color-mix(in_srgb,var(--kiosk-bone)_65%,transparent)] px-5 py-2.5 text-sm font-medium text-[var(--kiosk-ink)]">
            Hecho al momento
          </span>
          <span className="rounded-full border border-[var(--kiosk-line)] bg-[color-mix(in_srgb,var(--kiosk-bone)_65%,transparent)] px-5 py-2.5 text-sm font-medium text-[var(--kiosk-ink)]">
            Trazabilidad clara
          </span>
        </div>
      </div>
    </div>
  );
}
