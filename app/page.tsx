import { KioskShell } from "@/components/kiosk/KioskShell";
import { kioskCategories, kioskProducts } from "@/data/kiosk-mocks";

export default function Home() {
  return (
    <KioskShell categories={kioskCategories} products={kioskProducts} />
  );
}
