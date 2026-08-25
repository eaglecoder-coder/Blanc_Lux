export function cn(...classes: Array<string | false | null | undefined>) {
  return classes.filter(Boolean).join(" ");
}

/** Lien wa.me construit dynamiquement à partir du numéro officiel */
export function waHref(number: string, message: string) {
  return `https://wa.me/${number.replace(/\D/g, "")}?text=${encodeURIComponent(message)}`;
}

export function telHref(phone: string) {
  return `tel:${phone.replace(/[^+\d]/g, "")}`;
}

export function mapsHref(query: string) {
  return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(query)}`;
}

export function todayISO(offsetDays = 0) {
  const d = new Date();
  d.setDate(d.getDate() + offsetDays);
  const m = `${d.getMonth() + 1}`.padStart(2, "0");
  const day = `${d.getDate()}`.padStart(2, "0");
  return `${d.getFullYear()}-${m}-${day}`;
}

export function formatDateFR(iso: string) {
  if (!iso) return "—";
  const d = new Date(`${iso}T00:00:00`);
  if (Number.isNaN(d.getTime())) return iso;
  return d.toLocaleDateString("fr-FR", { day: "numeric", month: "long", year: "numeric" });
}

export function formatPrice(value: number | null, currency = "FCFA") {
  if (value == null) return "Sur demande";
  return `${value.toLocaleString("fr-FR")} ${currency}`;
}

export function nightsBetween(arrival: string, departure: string) {
  const a = new Date(`${arrival}T00:00:00`).getTime();
  const b = new Date(`${departure}T00:00:00`).getTime();
  return Math.round((b - a) / 86_400_000);
}
