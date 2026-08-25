import { useSearchParams } from "react-router-dom";
import { MessageCircle, Phone } from "lucide-react";
import PageHero from "../components/PageHero";
import { usePageMeta } from "../components/Seo";
import { Eyebrow, InfoNote, Reveal, SplitTitle } from "../components/ui";
import ReservationForm from "../components/ReservationForm";
import { hotel, IMAGES, reservationSteps } from "../data/hotel";
import { telHref, waHref } from "../lib/utils";

export default function Reservation() {
  const [searchParams] = useSearchParams();
  const preselected = searchParams.get("chambre") ?? "";

  usePageMeta(
    "Réservation | Blanc Lux Hôtel Béoumi",
    "Demandez votre réservation au Blanc Lux Hôtel à Béoumi : formulaire simple, réponse personnelle de l'équipe par téléphone ou WhatsApp.",
  );

  return (
    <>
      <PageHero
        image={IMAGES.hero}
        alt="Chambre du Blanc Lux Hôtel (photo d'illustration)"
        eyebrow="Réservation"
        title="Réservez votre escale"
        description="Quelques informations suffisent : votre demande part directement vers l'équipe de l'hôtel."
      />

      <section className="bg-ivory py-20 lg:py-28">
        <div className="mx-auto max-w-7xl px-6 md:px-10">
          <Reveal>
            <Eyebrow>Votre demande</Eyebrow>
            <h2 className="mt-5 max-w-2xl font-display text-4xl leading-[1.05] text-ink md:text-5xl">
              <SplitTitle text="Dites-nous quand vous arrivez" />
            </h2>
          </Reveal>

          <div className="mt-12 grid items-start gap-12 lg:grid-cols-12">
            {/* Formulaire */}
            <Reveal delay={0.1} className="lg:col-span-7">
              {/* key : réinitialise le formulaire si la chambre pré-sélectionnée change */}
              <ReservationForm key={preselected} preselectedRoom={preselected} />
            </Reveal>

            {/* Colonne accompagnement */}
            <div className="space-y-8 lg:col-span-5">
              <div className="lg:sticky lg:top-28 space-y-8">
                <Reveal delay={0.15}>
                  <div className="rounded-[4px] border border-ink/10 bg-white/70 p-8">
                    <h3 className="text-[11px] font-bold tracking-[0.26em] text-brass uppercase">
                      Comment ça se passe
                    </h3>
                    <ol className="mt-6 space-y-6">
                      {reservationSteps.map((step, i) => (
                        <li key={step.title} className="flex gap-4">
                          <span className="flex h-9 w-9 shrink-0 items-center justify-center border border-gold font-display text-lg text-brass italic">
                            {i + 1}
                          </span>
                          <span>
                            <span className="block font-display text-xl font-medium text-ink">
                              {step.title}
                            </span>
                            <span className="mt-1 block text-sm leading-relaxed text-ash">
                              {step.text}
                            </span>
                          </span>
                        </li>
                      ))}
                    </ol>
                  </div>
                </Reveal>

                <Reveal delay={0.22}>
                  <div className="rounded-[4px] bg-coal p-8 text-ivory">
                    <h3 className="font-display text-2xl font-medium">
                      Vous préférez <span className="text-gold italic">appeler</span> ?
                    </h3>
                    <p className="mt-3 text-sm leading-relaxed text-ivory/60">
                      C'est souvent le plus simple : l'équipe vous répond directement et confirme
                      disponibilité et tarif.
                    </p>
                    <p className="mt-5 font-display text-3xl text-gold">{hotel.phone}</p>
                    <div className="mt-6 flex flex-wrap gap-3">
                      <a
                        href={telHref(hotel.phone)}
                        className="inline-flex items-center gap-2.5 rounded-[3px] border border-ivory/40 px-5 py-3 text-[11px] font-bold tracking-[0.2em] text-ivory uppercase transition-colors hover:bg-ivory hover:text-ink"
                      >
                        <Phone className="h-3.5 w-3.5" aria-hidden /> Appeler
                      </a>
                      <a
                        href={waHref(
                          hotel.whatsappNumber,
                          `Bonjour ${hotel.name}, je souhaite réserver une chambre.`,
                        )}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2.5 rounded-[3px] bg-[#1faf57] px-5 py-3 text-[11px] font-bold tracking-[0.2em] text-ivory uppercase transition-colors hover:bg-[#178a45]"
                      >
                        <MessageCircle className="h-3.5 w-3.5" aria-hidden /> WhatsApp
                      </a>
                    </div>
                  </div>
                </Reveal>

                <Reveal delay={0.28}>
                  <InfoNote>
                    Ce site n'affiche pas de disponibilité en temps réel : il s'agit d'une demande
                    de réservation, confirmée personnellement par l'hôtel. Tarifs et conditions
                    seront précisés au moment de la confirmation.
                  </InfoNote>
                </Reveal>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
