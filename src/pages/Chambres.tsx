import { Check } from "lucide-react";
import PageHero from "../components/PageHero";
import { usePageMeta } from "../components/Seo";
import { ButtonLink, CtaBand, Eyebrow, InfoNote, Reveal, SplitTitle } from "../components/ui";
import RoomCard from "../components/RoomCard";
import { hotel, IMAGES, rooms } from "../data/hotel";
import { telHref } from "../lib/utils";

const included = [
  "Une literie soignée, pour de vraies nuits de repos",
  "Des chambres entretenues avec exigence",
  "Un cadre calme, pour se ressourcer",
  "Une équipe disponible et à l'écoute",
  "Des conseils pour découvrir Béoumi et la région",
  "Un accueil simple et chaleureux, à l'ivoirienne",
];

export default function Chambres() {
  usePageMeta(
    "Chambres & Suites | Blanc Lux Hôtel Béoumi",
    "Découvrez les chambres et suites du Blanc Lux Hôtel à Béoumi : des espaces pensés pour votre confort. Tarifs et disponibilités sur demande.",
  );

  return (
    <>
      <PageHero
        image={IMAGES.roomSuite}
        alt="Suite Blanc Lux (photo d'illustration)"
        eyebrow="Chambres & suites"
        title="Des espaces pensés pour votre confort"
        description="Trois ambiances, une même exigence : des nuits paisibles au cœur de Béoumi."
      />

      {/* ───── Intro + note ───── */}
      <section className="bg-ivory py-20 lg:py-28">
        <div className="mx-auto max-w-7xl px-6 md:px-10">
          <div className="grid gap-10 lg:grid-cols-12 lg:items-end">
            <Reveal className="lg:col-span-7">
              <Eyebrow>Votre séjour</Eyebrow>
              <h2 className="mt-5 font-display text-4xl leading-[1.05] text-ink md:text-5xl">
                <SplitTitle text="Choisissez votre rythme" />
              </h2>
              <p className="mt-6 max-w-2xl text-[15px] leading-relaxed text-ash">
                De la chambre Standard à la Suite signature, chaque espace a été pensé pour le
                repos : lumière douce, matériaux chaleureux et calme absolu. Les tarifs et
                disponibilités sont confirmés directement par l'hôtel, au moment de votre demande.
              </p>
            </Reveal>
            <Reveal delay={0.15} className="lg:col-span-5">
              <InfoNote>
                Les catégories, équipements et tarifs présentés sur cette page sont indicatifs et
                marqués « à confirmer ». Contactez l'hôtel au{" "}
                <a href={telHref(hotel.phone)} className="link-gold font-semibold text-brass">
                  {hotel.phone}
                </a>{" "}
                pour toute précision.
              </InfoNote>
            </Reveal>
          </div>
        </div>
      </section>

      {/* ───── Chambres détaillées ───── */}
      <section className="bg-sand/45 py-4 pb-24 lg:pb-32">
        <div className="mx-auto max-w-7xl space-y-14 px-6 md:px-10">
          {rooms.map((room, i) => (
            <Reveal key={room.id} delay={0.05}>
              <RoomCard room={room} detailed flip={i % 2 === 1} />
            </Reveal>
          ))}
        </div>
      </section>

      {/* ───── Inclus dans l'esprit Blanc Lux ───── */}
      <section className="bg-ivory py-24 lg:py-28">
        <div className="mx-auto max-w-7xl px-6 md:px-10">
          <Reveal>
            <Eyebrow>L'esprit Blanc Lux</Eyebrow>
            <h2 className="mt-5 max-w-2xl font-display text-4xl leading-[1.05] text-ink md:text-5xl">
              <SplitTitle text="Ce qui accompagne chaque séjour" />
            </h2>
          </Reveal>
          <ul className="mt-12 grid max-w-4xl gap-x-12 gap-y-5 sm:grid-cols-2">
            {included.map((item, i) => (
              <Reveal key={item} delay={i * 0.05}>
                <li className="flex items-start gap-3.5 border-t border-ink/10 pt-5 text-[15px] font-medium text-ink/80">
                  <Check className="mt-0.5 h-5 w-5 shrink-0 text-brass" aria-hidden />
                  {item}
                </li>
              </Reveal>
            ))}
          </ul>
          <Reveal className="mt-12">
            <ButtonLink to="/reservation" variant="ink">
              Demander une réservation
            </ButtonLink>
          </Reveal>
        </div>
      </section>

      <CtaBand
        title="Une question sur les chambres ?"
        subtitle={`Appelez l'hôtel au ${hotel.phone} ou envoyez une demande : l'équipe vous répond personnellement.`}
        actions={
          <>
            <ButtonLink href={telHref(hotel.phone)} variant="gold" arrow={false}>
              {hotel.phone}
            </ButtonLink>
            <ButtonLink to="/contact" variant="light">
              Nous contacter
            </ButtonLink>
          </>
        }
      />
    </>
  );
}
