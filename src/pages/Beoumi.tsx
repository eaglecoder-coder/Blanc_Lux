import { MapPin, Navigation2 } from "lucide-react";
import PageHero from "../components/PageHero";
import { usePageMeta } from "../components/Seo";
import { ButtonLink, CtaBand, Eyebrow, Reveal, SplitTitle } from "../components/ui";
import { placeIcons } from "../components/icons";
import { hotel, IMAGES, nearbyCategories, nearbyPlaces } from "../data/hotel";
import { mapsHref } from "../lib/utils";

const order: Array<keyof typeof nearbyCategories> = ["nature", "culture", "marches", "evenements"];

export default function Beoumi() {
  usePageMeta(
    "Bienvenue à Béoumi | Blanc Lux Hôtel",
    "Découvrez Béoumi, ville du centre de la Côte d'Ivoire : nature, culture, marchés et vie locale. Le Blanc Lux Hôtel vous accueille au Carrefour Château.",
  );

  return (
    <>
      <PageHero
        image={IMAGES.beoumi}
        alt="Paysage de savane aux environs de Béoumi (photo d'illustration)"
        eyebrow="La destination"
        title="Bienvenue à Béoumi"
        description="Une ville du centre de la Côte d'Ivoire, entre savane dorée, fleuve et authenticité."
      />

      {/* ───── Sticky 2 colonnes ───── */}
      <section className="bg-ivory py-24 lg:py-32">
        <div className="mx-auto grid max-w-7xl gap-16 px-6 md:px-10 lg:grid-cols-12">
          {/* Colonne intro — collante */}
          <div className="lg:col-span-5">
            <div className="lg:sticky lg:top-32">
              <Reveal>
                <Eyebrow>Découvrir</Eyebrow>
                <h2 className="mt-5 font-display text-4xl leading-[1.05] text-ink md:text-5xl">
                  <SplitTitle text="Béoumi, au cœur de la Côte d'Ivoire" />
                </h2>
                <p className="mt-7 text-[15px] leading-relaxed text-ash">
                  Située dans le centre du pays, dans la région du Gbêkê, Béoumi est une ville à
                  taille humaine, traversée par les grands paysages ivoiriens : savanes dorées,
                  cours d'eau et villages vivants.
                </p>
                <p className="mt-4 text-[15px] leading-relaxed text-ash">
                  C'est une destination de passage et de séjour à la fois — pour le travail, la
                  famille ou la découverte. Depuis le Blanc Lux Hôtel, au Carrefour Château, tout
                  commence à quelques pas.
                </p>
                <div className="mt-9 flex flex-wrap gap-4">
                  <ButtonLink href={mapsHref(hotel.mapsQuery)} variant="ink" arrow={false} className="gap-2.5">
                    <Navigation2 className="h-3.5 w-3.5" aria-hidden /> Itinéraire vers l'hôtel
                  </ButtonLink>
                  <ButtonLink to="/reservation" variant="outline">
                    Réserver
                  </ButtonLink>
                </div>
              </Reveal>
            </div>
          </div>

          {/* Colonne lieux */}
          <div className="lg:col-span-7">
            {order.map((catKey, gi) => {
              const Icon = placeIcons[catKey];
              const places = nearbyPlaces.filter((p) => p.category === catKey);
              if (places.length === 0) return null;
              return (
                <div key={catKey} className="mb-14 last:mb-0">
                  <Reveal delay={gi * 0.05}>
                    <h3 className="flex items-center gap-3 text-[12px] font-bold tracking-[0.26em] text-brass uppercase">
                      <Icon className="h-4 w-4" aria-hidden />
                      {nearbyCategories[catKey].label}
                    </h3>
                  </Reveal>
                  <div className="mt-5">
                    {places.map((place, i) => (
                      <Reveal key={place.id} delay={i * 0.06}>
                        <article className="group -mx-4 border-t border-ink/10 px-4 py-6 transition-colors duration-300 hover:bg-white">
                          <div className="flex flex-wrap items-baseline justify-between gap-2">
                            <h4 className="font-display text-2xl font-medium text-ink transition-transform duration-300 group-hover:translate-x-1">
                              {place.name}
                            </h4>
                            <span className="text-[10px] font-bold tracking-[0.2em] text-gold uppercase">
                              {place.distance ?? "Distance à confirmer"}
                            </span>
                          </div>
                          <p className="mt-2 max-w-xl text-sm leading-relaxed text-ash">
                            {place.description}
                          </p>
                          {!place.confirmed && (
                            <p className="mt-2 text-[11px] text-ash/70 italic">
                              Suggestion de découverte — détails à confirmer auprès de l'équipe de
                              l'hôtel.
                            </p>
                          )}
                        </article>
                      </Reveal>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ───── Carte ───── */}
      <section className="bg-sand/60 py-24 lg:py-28">
        <div className="mx-auto max-w-7xl px-6 md:px-10">
          <Reveal>
            <Eyebrow>Se repérer</Eyebrow>
            <h2 className="mt-5 font-display text-4xl leading-[1.05] text-ink md:text-5xl">
              <SplitTitle text="Béoumi sur la carte" />
            </h2>
          </Reveal>
          <Reveal delay={0.15} className="mt-10">
            <div className="overflow-hidden border border-ink/10 bg-white shadow-[0_2px_28px_rgba(23,23,23,0.06)]">
              <iframe
                title="Carte indicative — Béoumi, Côte d'Ivoire"
                src={hotel.mapEmbedUrl}
                className="h-[340px] w-full md:h-[460px]"
                loading="lazy"
              />
            </div>
            <p className="mt-3 flex items-center gap-2 text-[12px] text-ash italic">
              <MapPin className="h-3.5 w-3.5 text-brass" aria-hidden />
              Carte indicative centrée sur Béoumi — l'hôtel se trouve au Carrefour Château.
            </p>
          </Reveal>
        </div>
      </section>

      <CtaBand
        title="Et si votre prochain séjour commençait ici ?"
        subtitle="Le Blanc Lux Hôtel vous accueille au Carrefour Château, à Béoumi."
        actions={
          <>
            <ButtonLink to="/reservation" variant="gold">
              Réserver votre séjour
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
