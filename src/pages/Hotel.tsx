import { MessageCircle, Phone } from "lucide-react";
import PageHero from "../components/PageHero";
import { usePageMeta } from "../components/Seo";
import { ButtonLink, CtaBand, Eyebrow, InfoNote, Reveal, SplitTitle } from "../components/ui";
import { hotel, IMAGES, values } from "../data/hotel";
import { telHref, waHref } from "../lib/utils";

const valueSpans = [
  "md:col-span-3",
  "md:col-span-3",
  "md:col-span-2",
  "md:col-span-2",
  "md:col-span-2",
];

export default function Hotel() {
  usePageMeta(
    "L'hôtel | Blanc Lux Hôtel Béoumi",
    "Découvrez Blanc Lux Hôtel : un lieu de séjour confortable et accueillant au Carrefour Château, à Béoumi, en Côte d'Ivoire.",
  );

  return (
    <>
      <PageHero
        image={IMAGES.facade}
        alt="Façade du Blanc Lux Hôtel au crépuscule (photo d'illustration)"
        eyebrow="Blanc Lux Hôtel · Béoumi"
        title="Un lieu pensé pour vous"
        description="Confort, propreté, sérénité : une maison simple et élégante, au cœur de Béoumi."
      />

      {/* ───── Manifeste ───── */}
      <section className="bg-ivory py-24 lg:py-32">
        <div className="mx-auto grid max-w-7xl gap-14 px-6 md:px-10 lg:grid-cols-12">
          <Reveal className="lg:col-span-7">
            <Eyebrow>L'hôtel</Eyebrow>
            <p className="mt-6 font-display text-3xl leading-[1.2] text-ink md:text-5xl md:leading-[1.15]">
              « Ici, le confort est une promesse simple : une chambre soignée, le calme, et un
              accueil qui ressemble à la{" "}
              <span className="text-brass italic">Côte d'Ivoire</span>. »
            </p>
          </Reveal>
          <div className="lg:col-span-5">
            <Reveal delay={0.15}>
              <p className="text-[15px] leading-relaxed text-ash">
                Blanc Lux Hôtel est né d'une conviction : à Béoumi, les voyageurs méritent une
                adresse à la hauteur de l'hospitalité ivoirienne. Un lieu propre et élégant, où
                l'on se sent attendu — que l'on arrive pour une nuit ou pour plusieurs semaines.
              </p>
              <p className="mt-4 text-[15px] leading-relaxed text-ash">
                Professionnels, familles, couples, visiteurs de passage : chacun y trouve un rythme
                doux, des espaces pensés pour le repos et une équipe qui prend soin des détails.
              </p>
            </Reveal>
            <Reveal delay={0.25} className="mt-8">
              <InfoNote>{hotel.provisionalNotice}</InfoNote>
            </Reveal>
          </div>
        </div>
      </section>

      {/* ───── Engagements ───── */}
      <section className="bg-sand/45 py-24 lg:py-28">
        <div className="mx-auto max-w-7xl px-6 md:px-10">
          <Reveal>
            <Eyebrow>Nos engagements</Eyebrow>
            <h2 className="mt-5 max-w-2xl font-display text-4xl leading-[1.05] text-ink md:text-6xl">
              <SplitTitle text="Ce qui fait l'esprit de la maison" />
            </h2>
          </Reveal>
          <div className="mt-14 grid gap-x-10 gap-y-12 md:grid-cols-6">
            {values.map((value, i) => (
              <Reveal key={value.title} delay={i * 0.07} className={valueSpans[i]}>
                <div className="border-l-2 border-gold pl-6">
                  <p className="font-display text-xl text-brass italic">
                    {String(i + 1).padStart(2, "0")}
                  </p>
                  <h3 className="mt-2 font-display text-2xl font-medium text-ink md:text-3xl">
                    {value.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-ash">{value.text}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ───── Duo d'images ───── */}
      <section className="bg-ivory py-24 lg:py-32">
        <div className="mx-auto grid max-w-7xl gap-8 px-6 md:px-10 lg:grid-cols-12">
          <Reveal className="group lg:col-span-7">
            <div className="relative">
              <div className="absolute inset-0 translate-x-4 translate-y-4 border border-gold/60" aria-hidden />
              <div className="relative overflow-hidden">
                <img
                  src={IMAGES.roomDeluxe}
                  alt="Chambre Deluxe (photo d'illustration)"
                  loading="lazy"
                  className="aspect-[4/3] w-full object-cover transition-transform duration-[1600ms] ease-out group-hover:scale-[1.05]"
                />
              </div>
            </div>
          </Reveal>
          <Reveal delay={0.15} className="group lg:col-span-5 lg:mt-20">
            <div className="relative">
              <div className="absolute inset-0 -translate-x-4 translate-y-4 border border-gold/60" aria-hidden />
              <div className="relative overflow-hidden">
                <img
                  src={IMAGES.terrasse}
                  alt="Terrasse en soirée (photo d'illustration)"
                  loading="lazy"
                  className="aspect-[4/3] w-full object-cover transition-transform duration-[1600ms] ease-out group-hover:scale-[1.05]"
                />
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* ───── Informations pratiques ───── */}
      <section className="bg-ivory pb-24 lg:pb-32">
        <div className="mx-auto max-w-7xl px-6 md:px-10">
          <Reveal>
            <Eyebrow>Informations pratiques</Eyebrow>
            <h2 className="mt-5 font-display text-4xl leading-[1.05] text-ink md:text-5xl">
              <SplitTitle text="L'essentiel, en un coup d'œil" />
            </h2>
          </Reveal>

          <dl className="mt-12 max-w-4xl">
            {[
              {
                label: "Adresse",
                value: <>{hotel.address.line} — {hotel.address.city}, {hotel.address.country}</>,
              },
              {
                label: "Téléphone",
                value: (
                  <a href={telHref(hotel.phone)} className="link-gold font-semibold text-brass">
                    {hotel.phone}
                  </a>
                ),
              },
              {
                label: "WhatsApp",
                value: (
                  <a
                    href={waHref(hotel.whatsappNumber, `Bonjour ${hotel.name}, je vous écris depuis votre site internet.`)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="link-gold inline-flex items-center gap-2 font-semibold text-brass"
                  >
                    <MessageCircle className="h-4 w-4" aria-hidden /> Discuter avec l'hôtel
                  </a>
                ),
              },
              {
                label: "Point de repère",
                value: <>Carrefour Château, un repère simple et connu au cœur de Béoumi.</>,
              },
              {
                label: "Réception",
                value: hotel.receptionHours ? (
                  <>{hotel.receptionHours}</>
                ) : (
                  <span className="italic text-ash">
                    Horaires à confirmer — appelez-nous avant votre arrivée.
                  </span>
                ),
              },
            ].map((row) => (
              <div
                key={row.label}
                className="grid gap-1 border-t border-ink/10 py-5 text-[15px] md:grid-cols-[240px_1fr] md:gap-6"
              >
                <dt className="text-[11px] font-bold tracking-[0.24em] text-ash uppercase md:pt-1">
                  {row.label}
                </dt>
                <dd className="text-ink/85">{row.value}</dd>
              </div>
            ))}
            <div className="border-t border-ink/10" aria-hidden />
          </dl>
        </div>
      </section>

      <CtaBand
        title="Votre chambre vous attend à Béoumi"
        subtitle="Réservez en quelques minutes : votre demande part directement vers l'équipe de l'hôtel."
        actions={
          <>
            <ButtonLink to="/reservation" variant="gold">
              Réserver votre séjour
            </ButtonLink>
            <ButtonLink to="/chambres" variant="light">
              Voir les chambres
            </ButtonLink>
          </>
        }
      />
    </>
  );
}
