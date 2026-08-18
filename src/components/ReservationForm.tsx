import { useState } from "react";
import type { FormEvent } from "react";
import { Check, Send } from "lucide-react";
import { hotel, rooms } from "../data/hotel";
import { cn, formatDateFR, nightsBetween, todayISO, waHref } from "../lib/utils";

interface FormState {
  fullName: string;
  phone: string;
  email: string;
  arrival: string;
  departure: string;
  adults: string;
  children: string;
  roomId: string;
  message: string;
}

type Errors = Partial<Record<keyof FormState, string>>;

const initialState = (roomId: string): FormState => ({
  fullName: "",
  phone: "",
  email: "",
  arrival: "",
  departure: "",
  adults: "1",
  children: "0",
  roomId,
  message: "",
});

export default function ReservationForm({ preselectedRoom = "" }: { preselectedRoom?: string }) {
  const [form, setForm] = useState<FormState>(() => initialState(preselectedRoom));
  const [errors, setErrors] = useState<Errors>({});
  const [submitted, setSubmitted] = useState(false);

  const set = (key: keyof FormState) => (value: string) => {
    setForm((f) => ({ ...f, [key]: value }));
    setErrors((e) => ({ ...e, [key]: undefined }));
  };

  const validate = (f: FormState): Errors => {
    const e: Errors = {};
    if (f.fullName.trim().length < 3) e.fullName = "Veuillez indiquer votre nom complet.";
    if (!/^\+?[0-9][0-9 .\-]{7,}$/.test(f.phone.trim()))
      e.phone = "Veuillez indiquer un numéro de téléphone valide.";
    if (f.email.trim() && !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(f.email.trim()))
      e.email = "L'adresse e-mail semble invalide.";
    if (!f.arrival) e.arrival = "Indiquez votre date d'arrivée.";
    else if (f.arrival < todayISO()) e.arrival = "La date d'arrivée est déjà passée.";
    if (!f.departure) e.departure = "Indiquez votre date de départ.";
    else if (f.arrival && f.departure <= f.arrival)
      e.departure = "Le départ doit être postérieur à l'arrivée.";
    if (!f.adults || Number(f.adults) < 1) e.adults = "Au moins un adulte.";
    return e;
  };

  const onSubmit = (ev: FormEvent) => {
    ev.preventDefault();
    const e = validate(form);
    setErrors(e);
    if (Object.keys(e).length === 0) {
      setSubmitted(true);
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

  const roomName =
    rooms.find((r) => r.id === form.roomId)?.name ?? "À discuter avec l'hôtel";
  const nights = form.arrival && form.departure ? nightsBetween(form.arrival, form.departure) : 0;

  const whatsappMessage = [
    `Bonjour ${hotel.name},`,
    "",
    "Je souhaite demander une réservation :",
    "",
    `• Nom : ${form.fullName}`,
    `• Téléphone : ${form.phone}`,
    form.email ? `• E-mail : ${form.email}` : "",
    `• Arrivée : ${formatDateFR(form.arrival)}`,
    `• Départ : ${formatDateFR(form.departure)} (${nights} nuit${nights > 1 ? "s" : ""})`,
    `• Voyageurs : ${form.adults} adulte${Number(form.adults) > 1 ? "s" : ""}${
      Number(form.children) > 0 ? ` · ${form.children} enfant${Number(form.children) > 1 ? "s" : ""}` : ""
    }`,
    `• Chambre souhaitée : ${roomName}`,
    form.message.trim() ? `\nMessage : ${form.message.trim()}` : "",
    "",
    "Merci de me confirmer la disponibilité et le tarif.",
  ]
    .filter((l) => l !== "")
    .join("\n");

  /* ─────────── État succès ─────────── */
  if (submitted) {
    return (
      <div className="rounded-[4px] border border-gold/40 bg-white/80 p-8 md:p-12">
        <span className="flex h-16 w-16 items-center justify-center rounded-full border-2 border-gold text-brass">
          <Check className="h-7 w-7" aria-hidden />
        </span>
        <h3 className="mt-6 font-display text-3xl font-medium text-ink md:text-4xl">
          Votre demande est prête
        </h3>
        <p className="mt-3 max-w-lg text-sm leading-relaxed text-ash">
          Récapitulatif vérifié. Il ne reste qu'à l'envoyer à l'équipe : cliquez sur le bouton
          ci-dessous pour transmettre votre demande via WhatsApp — l'hôtel vous recontacte pour
          confirmer disponibilité et tarif.
        </p>

        <dl className="mt-8 grid gap-x-10 gap-y-4 border-y border-ink/10 py-6 text-sm sm:grid-cols-2">
          <div>
            <dt className="text-[10px] font-bold tracking-[0.22em] text-ash uppercase">Nom</dt>
            <dd className="mt-1 font-semibold text-ink">{form.fullName}</dd>
          </div>
          <div>
            <dt className="text-[10px] font-bold tracking-[0.22em] text-ash uppercase">Téléphone</dt>
            <dd className="mt-1 font-semibold text-ink">{form.phone}</dd>
          </div>
          <div>
            <dt className="text-[10px] font-bold tracking-[0.22em] text-ash uppercase">Séjour</dt>
            <dd className="mt-1 font-semibold text-ink">
              {formatDateFR(form.arrival)} → {formatDateFR(form.departure)}
              <span className="ml-2 font-display text-brass italic">
                {nights} nuit{nights > 1 ? "s" : ""}
              </span>
            </dd>
          </div>
          <div>
            <dt className="text-[10px] font-bold tracking-[0.22em] text-ash uppercase">Voyageurs</dt>
            <dd className="mt-1 font-semibold text-ink">
              {form.adults} adulte{Number(form.adults) > 1 ? "s" : ""}
              {Number(form.children) > 0 && `, ${form.children} enfant${Number(form.children) > 1 ? "s" : ""}`}
            </dd>
          </div>
          <div className="sm:col-span-2">
            <dt className="text-[10px] font-bold tracking-[0.22em] text-ash uppercase">Chambre souhaitée</dt>
            <dd className="mt-1 font-semibold text-ink">{roomName}</dd>
          </div>
          {form.message.trim() && (
            <div className="sm:col-span-2">
              <dt className="text-[10px] font-bold tracking-[0.22em] text-ash uppercase">Message</dt>
              <dd className="mt-1 text-ink/80 italic">{form.message}</dd>
            </div>
          )}
        </dl>

        <div className="mt-8 flex flex-wrap items-center gap-4">
          <a
            href={waHref(hotel.whatsappNumber, whatsappMessage)}
            target="_blank"
            rel="noopener noreferrer"
            className="group inline-flex items-center gap-3 rounded-[3px] bg-[#1faf57] px-7 py-4 text-[11px] font-bold tracking-[0.22em] text-ivory uppercase transition-colors hover:bg-[#178a45]"
          >
            <Send className="h-4 w-4 transition-transform group-hover:translate-x-0.5" aria-hidden />
            Envoyer via WhatsApp
          </a>
          <button
            type="button"
            onClick={() => setSubmitted(false)}
            className="link-gold text-[11px] font-bold tracking-[0.2em] text-ink/60 uppercase"
          >
            Modifier ma demande
          </button>
        </div>

        <p className="mt-6 text-[12px] leading-relaxed text-ash/80 italic">
          Aucune disponibilité en temps réel n'est affichée sur ce site : votre demande est
          transmise directement à l'équipe, qui vous répond personnellement.
        </p>
      </div>
    );
  }

  /* ─────────── Formulaire ─────────── */
  const err = (key: keyof FormState) =>
    errors[key] ? (
      <p id={`err-${key}`} role="alert" className="mt-1.5 text-[12px] font-semibold text-red-500">
        {errors[key]}
      </p>
    ) : null;

  const inputProps = (key: keyof FormState) => ({
    "aria-invalid": Boolean(errors[key]),
    "aria-describedby": errors[key] ? `err-${key}` : undefined,
    className: cn("field", errors[key] && "field-error"),
  });

  return (
    <form onSubmit={onSubmit} noValidate className="rounded-[4px] border border-ink/10 bg-white/70 p-8 md:p-10">
      <div className="grid gap-6 sm:grid-cols-2">
        <div className="sm:col-span-2">
          <label htmlFor="fullName" className="flabel">Nom complet *</label>
          <input
            id="fullName"
            type="text"
            autoComplete="name"
            placeholder="Ex. : Aya Kouassi"
            value={form.fullName}
            onChange={(e) => set("fullName")(e.target.value)}
            {...inputProps("fullName")}
          />
          {err("fullName")}
        </div>

        <div>
          <label htmlFor="phone" className="flabel">Téléphone *</label>
          <input
            id="phone"
            type="tel"
            autoComplete="tel"
            placeholder="+225 07 00 00 00 00"
            value={form.phone}
            onChange={(e) => set("phone")(e.target.value)}
            {...inputProps("phone")}
          />
          {err("phone")}
        </div>

        <div>
          <label htmlFor="email" className="flabel">E-mail (facultatif)</label>
          <input
            id="email"
            type="email"
            autoComplete="email"
            placeholder="vous@exemple.ci"
            value={form.email}
            onChange={(e) => set("email")(e.target.value)}
            {...inputProps("email")}
          />
          {err("email")}
        </div>

        <div>
          <label htmlFor="arrival" className="flabel">Date d'arrivée *</label>
          <input
            id="arrival"
            type="date"
            min={todayISO()}
            value={form.arrival}
            onChange={(e) => set("arrival")(e.target.value)}
            {...inputProps("arrival")}
          />
          {err("arrival")}
        </div>

        <div>
          <label htmlFor="departure" className="flabel">Date de départ *</label>
          <input
            id="departure"
            type="date"
            min={form.arrival || todayISO()}
            value={form.departure}
            onChange={(e) => set("departure")(e.target.value)}
            {...inputProps("departure")}
          />
          {err("departure")}
        </div>

        <div>
          <label htmlFor="adults" className="flabel">Adultes *</label>
          <select
            id="adults"
            value={form.adults}
            onChange={(e) => set("adults")(e.target.value)}
            {...inputProps("adults")}
          >
            {[1, 2, 3, 4, 5, 6].map((n) => (
              <option key={n} value={n}>{n} adulte{n > 1 ? "s" : ""}</option>
            ))}
          </select>
          {err("adults")}
        </div>

        <div>
          <label htmlFor="children" className="flabel">Enfants</label>
          <select
            id="children"
            value={form.children}
            onChange={(e) => set("children")(e.target.value)}
            className="field"
          >
            {[0, 1, 2, 3, 4].map((n) => (
              <option key={n} value={n}>{n === 0 ? "Aucun enfant" : `${n} enfant${n > 1 ? "s" : ""}`}</option>
            ))}
          </select>
        </div>

        <div className="sm:col-span-2">
          <label htmlFor="roomId" className="flabel">Type de chambre</label>
          <select
            id="roomId"
            value={form.roomId}
            onChange={(e) => set("roomId")(e.target.value)}
            className="field"
          >
            <option value="">À discuter avec l'hôtel</option>
            {rooms.map((r) => (
              <option key={r.id} value={r.id}>{r.name}</option>
            ))}
          </select>
        </div>

        <div className="sm:col-span-2">
          <label htmlFor="message" className="flabel">Message (facultatif)</label>
          <textarea
            id="message"
            rows={4}
            placeholder="Heure d'arrivée estimée, demandes particulières…"
            value={form.message}
            onChange={(e) => set("message")(e.target.value)}
            className="field resize-none"
          />
        </div>
      </div>

      <div className="mt-8 flex flex-wrap items-center gap-5">
        <button
          type="submit"
          className="group inline-flex items-center gap-3 rounded-[3px] bg-gold px-8 py-4 text-[11px] font-bold tracking-[0.22em] text-ink uppercase transition-colors duration-300 hover:bg-brass hover:text-ivory"
        >
          Demander une réservation
          <Send className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" aria-hidden />
        </button>
        <p className="text-[12px] text-ash italic">
          * Champs requis — aucune disponibilité simulée, l'hôtel vous répond personnellement.
        </p>
      </div>
    </form>
  );
}
