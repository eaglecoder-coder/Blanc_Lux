import {
  Car,
  Coffee,
  ConciergeBell,
  Landmark,
  Music,
  ShieldCheck,
  ShoppingBasket,
  Snowflake,
  Sparkles,
  Shirt,
  Tv,
  UtensilsCrossed,
  Waves,
  Wifi,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";
import type { NearbyPlace, ServiceIcon } from "../data/hotel";

/** Icônes des services de l'hôtel */
export const serviceIcons: Record<ServiceIcon, LucideIcon> = {
  wifi: Wifi,
  clim: Snowflake,
  parking: Car,
  reception: ConciergeBell,
  restaurant: UtensilsCrossed,
  roomService: Coffee,
  cleaning: Sparkles,
  security: ShieldCheck,
  laundry: Shirt,
  tv: Tv,
};

/** Icônes des catégories de lieux autour de Béoumi */
export const placeIcons: Record<NearbyPlace["category"], LucideIcon> = {
  nature: Waves,
  culture: Landmark,
  marches: ShoppingBasket,
  evenements: Music,
};

/** Petit losange doré — séparateur signature du site */
export function Diamond({ className = "h-2 w-2 text-gold" }: { className?: string }) {
  return (
    <svg viewBox="0 0 10 10" className={className} aria-hidden focusable="false">
      <rect x="1.9" y="1.9" width="6.2" height="6.2" transform="rotate(45 5 5)" fill="currentColor" />
    </svg>
  );
}
