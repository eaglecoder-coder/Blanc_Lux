import { useState } from "react";
import type { FormEvent } from "react";
import { Check, Clock, Mail, MapPin, MessageCircle, Phone, Send } from "lucide-react";
import PageHero from "../components/PageHero";
import { usePageMeta } from "../components/Seo";
import { ButtonLink, Eyebrow, Reveal, SplitTitle } from "../components/ui";
import { hotel, IMAGES } from "../data/hotel";
import { cn, telHref, waHref } from "../lib/utils";

interface ContactState {
  name: string;
  phone: string;
  email: string;
  subject: string;
  message: string;
}

type ContactErrors = Partial<Record<keyof ContactState, string>>;

const initial: ContactState = { name: "", phone: "", email: "", subject: "Question sur les chambres", message: "" };

export default function Contact() {
  const [form, setForm] = useState<ContactState>(initial);
  const [errors, setErrors] = useState<ContactErrors>({});
  const [sent, setSent] = useState(false);

  usePageMeta(
    "Contact | Blanc Lux Hôtel Béoumi",
    "Contactez le Blanc Lux Hôtel à Béoumi : Carrefour Château, +225 07 11 60 24 60. Téléphone, WhatsApp ou formulaire de contact.",
  );

  const set = (key: keyof ContactState) => (value: string) => {
    setForm((f) => ({ ...f, [key]: value }));
    setErrors((e) => ({ ...e, [key]: undefined }));
  };

  const onSubmit = (ev: FormEvent) => {
    ev.preventDefault();
    const e: ContactErrors = {};
    if (form.name.trim().length < 3) e.name = "Veuillez indiquer votre nom.";
    if (!/^\+?[0-9][0-9 .\-]{7,}$/.test(form.phone.trim()))
      e.phone = "Veuillez indiquer un téléphone valide.";
    if (form.email.trim() && !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(form.email.trim()))
      e.email = "L'adresse e-mail semble invalide.";
    if (form.message.trim().length < 10) e.message = "Votre message est un peu court (10 caractères min.).";
    setErrors(e);
    if (Object.keys(e).length === 0) setSent(true);
  };

  const whatsappMessage = [
    `Bonjour ${hotel.name},`,
    "",
    `• Nom : ${form.name}`,
    `• Téléphone : ${form.phone}`,
    form.email ? `• E-mail : ${form.email}` : "",
    `• Sujet : ${form.subject}`,
    "",
    form.message.trim(),
  ]
    .filter((l) => l !== "")
    .join("\n");

  const err = (key: keyof ContactState) =>
    errors[key] ? (
      <p id={`cerr-${key}`} role="alert" className="mt-1.5 text-[12px] font-semibold text-red-500">
        {errors[key]}
      </p>
    ) : null;

  const inputProps = (key: keyof ContactState) => ({
    "aria-invalid": Boolean(errors[key]),
    "aria-describedby": errors[key] ? `cerr-${key}` : undefined,
    className: cn("field", errors[key] && "field-error"),
  });

  return (
    <>
      <PageHero
        image={IMAGES.facade}
        alt="Blanc Lux Hôtel, Béoumi (photo d'illustration)"
        eyebrow="Contact"
        title="Parlons de votre séjour"
        description="Une question, une demande, une réservation ? L'équipe vous répond personnellement."
      />

      <section className="bg-ivory py-20 lg:py-28">
        <div className="mx-auto grid max-w-7xl gap-14 px-6 md:px-10 lg:grid-cols-12">
          {/* Coordonnées */}
          <div className="lg:col-span-5">
            <Reveal>
              <Eyebrow>Nos coordonnées</Eyebrow>
              <h2 className="mt-5 font-display text-4xl leading-[1.05] text-ink md:text-5xl">
                <SplitTitle text="Toujours joignables" />
              </h2>
            </Reveal>

            <Reveal delay={0.15}>
              <ul className="mt-9 space-y-7 text-[15px] text-ink/80">
                <li className="flex items-start gap-4">
                  <MapPin className="mt-1 h-5 w-5 shrink-0 text-brass" aria-hidden />
                  <span>
                    <span className="block text-[11px] font-bold tracking-[0.22em] text-ash uppercase">Adresse</span>
                    <span className="mt-1 block font-medium">
                      {hotel.address.line}
                      <br />
                      {hotel.address.city}, {hotel.address.country}
                    </span>
                  </span>
                </li>
                <li className="flex items-start gap-4">
                  <Phone className="mt-1 h-5 w-5 shrink-0 text-brass" aria-hidden />
                  <span>
                    <span className="block text-[11px] font-bold tracking-[0.22em] text-ash uppercase">Téléphone</span>
                    <a href={telHref(hotel.phone)} className="link-gold mt-1 block font-semibold text-ink">
                      {hotel.phone}
                    </a>
                  </span>
                </li>
                <li className="flex items-start gap-4">
                  <Mail className="mt-1 h-5 w-5 shrink-0 text-brass" aria-hidden />
                  <span>
                    <span className="block text-[11px] font-bold tracking-[0.22em] text-ash uppercase">E-mail</span>
                    <span className="mt-1 block italic text-ash">
                      {hotel.email || "Adresse officielle à venir — utilisez le téléphone ou WhatsApp."}
                    </span>
                  </span>
                </li>
                <li className="flex items-start gap-4">
                  <Clock className="mt-1 h-5 w-5 shrink-0 text-brass" aria-hidden />
                  <span>
                    <span className="block text-[11px] font-bold tracking-[0.22em] text-ash uppercase">Réception</span>
                    <span className="mt-1 block italic text-ash">
                      {hotel.receptionHours || "Horaires à confirmer — appelez avant votre arrivée."}
                    </span>
                  </span>
                </li>
              </ul>

              <div className="mt-10 flex flex-wrap gap-3.5">
                <ButtonLink href={telHref(hotel.phone)} variant="gold" arrow={false} className="gap-2.5">
                  <Phone className="h-3.5 w-3.5" aria-hidden /> Appeler
                </ButtonLink>
                <ButtonLink
                  href={waHref(hotel.whatsappNumber, `Bonjour ${hotel.name}, je vous écris depuis votre site internet.`)}
                  variant="whatsapp"
                  arrow={false}
                  className="gap-2.5"
                >
                  <MessageCircle className="h-3.5 w-3.5" aria-hidden /> WhatsApp
                </ButtonLink>
              </div>
            </Reveal>
          </div>

          {/* Formulaire */}
          <div className="lg:col-span-7">
            <Reveal delay={0.1}>
              {sent ? (
                <div className="rounded-[4px] border border-gold/40 bg-white/80 p-8 md:p-12">
                  <span className="flex h-16 w-16 items-center justify-center rounded-full border-2 border-gold text-brass">
                    <Check className="h-7 w-7" aria-hidden />
                  </span>
                  <h3 className="mt-6 font-display text-3xl font-medium text-ink">
                    Votre message est prêt
                  </h3>
                  <p className="mt-3 max-w-lg text-sm leading-relaxed text-ash">
                    Merci {form.name.split(" ")[0]} ! Cliquez ci-dessous pour transmettre votre
                    message à l'hôtel via WhatsApp — l'équipe vous répondra rapidement.
                  </p>
                  <div className="mt-8 flex flex-wrap gap-4">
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
                      onClick={() => {
                        setSent(false);
                        setForm(initial);
                      }}
                      className="link-gold text-[11px] font-bold tracking-[0.2em] text-ink/60 uppercase"
                    >
                      Écrire un autre message
                    </button>
                  </div>
                </div>
              ) : (
                <form
                  onSubmit={onSubmit}
                  noValidate
                  className="rounded-[4px] border border-ink/10 bg-white/70 p-8 md:p-10"
                >
                  <h3 className="font-display text-3xl font-medium text-ink">Écrivez-nous</h3>
                  <div className="mt-8 grid gap-6 sm:grid-cols-2">
                    <div>
                      <label htmlFor="cname" className="flabel">Nom complet *</label>
                      <input
                        id="cname"
                        type="text"
                        autoComplete="name"
                        placeholder="Votre nom"
                        value={form.name}
                        onChange={(e) => set("name")(e.target.value)}
                        {...inputProps("name")}
                      />
                      {err("name")}
                    </div>
                    <div>
                      <label htmlFor="cphone" className="flabel">Téléphone *</label>
                      <input
                        id="cphone"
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
                      <label htmlFor="cemail" className="flabel">E-mail (facultatif)</label>
                      <input
                        id="cemail"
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
                      <label htmlFor="csubject" className="flabel">Sujet</label>
                      <select
                        id="csubject"
                        value={form.subject}
                        onChange={(e) => set("subject")(e.target.value)}
                        className="field"
                      >
                        <option>Question sur les chambres</option>
                        <option>Demande de réservation</option>
                        <option>Séjour en groupe</option>
                        <option>Déplacement professionnel</option>
                        <option>Autre demande</option>
                      </select>
                    </div>
                    <div className="sm:col-span-2">
                      <label htmlFor="cmessage" className="flabel">Message *</label>
                      <textarea
                        id="cmessage"
                        rows={5}
                        placeholder="Comment pouvons-nous vous aider ?"
                        value={form.message}
                        onChange={(e) => set("message")(e.target.value)}
                        className={cn("field resize-none", errors.message && "field-error")}
                        aria-invalid={Boolean(errors.message)}
                        aria-describedby={errors.message ? "cerr-message" : undefined}
                      />
                      {err("message")}
                    </div>
                  </div>
                  <div className="mt-8">
                    <button
                      type="submit"
                      className="group inline-flex items-center gap-3 rounded-[3px] bg-ink px-8 py-4 text-[11px] font-bold tracking-[0.22em] text-ivory uppercase transition-colors duration-300 hover:bg-gold hover:text-ink"
                    >
                      Préparer mon message
                      <Send className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" aria-hidden />
                    </button>
                  </div>
                </form>
              )}
            </Reveal>
          </div>
        </div>
      </section>

      {/* Carte */}
      <section className="bg-sand/60 pb-24 lg:pb-32">
        <div className="mx-auto max-w-7xl px-6 md:px-10">
          <Reveal>
            <div className="overflow-hidden border border-ink/10 bg-white shadow-[0_2px_28px_rgba(23,23,23,0.06)]">
              <iframe
                title="Carte indicative — Béoumi, Côte d'Ivoire"
                src={hotel.mapEmbedUrl}
                className="h-[320px] w-full md:h-[420px]"
                loading="lazy"
              />
            </div>
            <p className="mt-3 text-[12px] text-ash italic">
              Blanc Lux Hôtel — {hotel.address.full}. Repère : Carrefour Château.
            </p>
          </Reveal>
        </div>
      </section>
    </>
  );
}
