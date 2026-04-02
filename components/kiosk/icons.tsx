import type { CategoryIconKey } from "@/types/kiosk";

const cls = "h-6 w-6 shrink-0";

export function CategoryIcon({
  name,
  className = "",
}: {
  name: CategoryIconKey;
  className?: string;
}) {
  const c = `${cls} ${className}`.trim();
  switch (name) {
    case "sparkles":
      return (
        <svg className={c} viewBox="0 0 24 24" fill="none" aria-hidden>
          <path
            d="M12 3l1.2 3.6L17 8l-3.8 1.4L12 13l-1.2-3.6L7 8l3.8-1.4L12 3zM5 14l.8 2.4L8 17l-2.2.8L5 20l-.8-2.4L2 17l2.2-.8L5 14zm12 2l.7 2.1L19 19l-2.1.8L16 22l-.7-2.1L13 19l2.1-.8L17 16z"
            fill="currentColor"
            opacity="0.9"
          />
        </svg>
      );
    case "bowl":
      return (
        <svg className={c} viewBox="0 0 24 24" fill="none" aria-hidden>
          <ellipse
            cx="12"
            cy="14"
            rx="9"
            ry="4"
            stroke="currentColor"
            strokeWidth="1.5"
          />
          <path
            d="M3 14c0-4 3.5-8 9-8s9 4 9 8"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
          />
        </svg>
      );
    case "leaf":
      return (
        <svg className={c} viewBox="0 0 24 24" fill="none" aria-hidden>
          <path
            d="M12 20c4-3 8-8 8-14a8 8 0 00-14 4c-2 4-1 8 2 10"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );
    case "wrap":
      return (
        <svg className={c} viewBox="0 0 24 24" fill="none" aria-hidden>
          <path
            d="M5 10c3-2 7-2 14 0v6c-7 2-11 2-14 0V10z"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinejoin="round"
          />
          <path
            d="M8 10v6M12 9v8M16 10v6"
            stroke="currentColor"
            strokeWidth="1.2"
            opacity="0.45"
          />
        </svg>
      );
    case "sandwich":
      return (
        <svg className={c} viewBox="0 0 24 24" fill="none" aria-hidden>
          <path
            d="M5 8h14v2H5V8zm0 4h14v2H5v-2zm0 4h14v2H5v-2z"
            fill="currentColor"
            opacity="0.85"
          />
        </svg>
      );
    case "protein":
      return (
        <svg className={c} viewBox="0 0 24 24" fill="none" aria-hidden>
          <path
            d="M8 7c2-2 6-2 8 0v10c-2 2-6 2-8 0V7z"
            stroke="currentColor"
            strokeWidth="1.5"
          />
          <path
            d="M10 10h4M10 14h4"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
          />
        </svg>
      );
    case "smoothie":
      return (
        <svg className={c} viewBox="0 0 24 24" fill="none" aria-hidden>
          <path
            d="M8 4h8l-1 14H9L8 4z"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinejoin="round"
          />
          <path
            d="M7 6h10"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
          />
        </svg>
      );
    case "juice":
      return (
        <svg className={c} viewBox="0 0 24 24" fill="none" aria-hidden>
          <path
            d="M9 3h6v3l4 12H5l4-12V3z"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinejoin="round"
          />
        </svg>
      );
    case "coffee":
      return (
        <svg className={c} viewBox="0 0 24 24" fill="none" aria-hidden>
          <path
            d="M5 9h12v6a3 3 0 01-3 3H8a3 3 0 01-3-3V9z"
            stroke="currentColor"
            strokeWidth="1.5"
          />
          <path
            d="M17 11h1a2 2 0 010 4h-1"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
          />
        </svg>
      );
    case "snack":
      return (
        <svg className={c} viewBox="0 0 24 24" fill="none" aria-hidden>
          <rect
            x="5"
            y="7"
            width="14"
            height="10"
            rx="2"
            stroke="currentColor"
            strokeWidth="1.5"
          />
        </svg>
      );
    case "dessert":
      return (
        <svg className={c} viewBox="0 0 24 24" fill="none" aria-hidden>
          <path
            d="M6 11h12v2a4 4 0 01-4 4h-4a4 4 0 01-4-4v-2z"
            stroke="currentColor"
            strokeWidth="1.5"
          />
          <path
            d="M8 11V9a4 4 0 018 0v2"
            stroke="currentColor"
            strokeWidth="1.5"
          />
        </svg>
      );
    case "kids":
      return (
        <svg className={c} viewBox="0 0 24 24" fill="none" aria-hidden>
          <circle cx="9" cy="9" r="2" stroke="currentColor" strokeWidth="1.5" />
          <circle cx="15" cy="9" r="2" stroke="currentColor" strokeWidth="1.5" />
          <path
            d="M6 18c1.5-2 4.5-3 6-3s4.5 1 6 3"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
          />
        </svg>
      );
    default:
      return null;
  }
}
