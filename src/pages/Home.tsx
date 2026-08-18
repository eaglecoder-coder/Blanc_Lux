import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowUpRight, MessageCircle, MapPin, Navigation2, Phone } from "lucide-react";
import { usePageMeta } from "../components/Seo";
import { ButtonLink, CtaBand, Eyebrow, Reveal, SplitTitle } from "../components/ui";
import { Diamond, serviceIcons } from "../components/icons";
import RoomCard from "../components/RoomCard";
import { gallery, hotel, IMAGES, rooms, services } from "../data/hotel";
import { mapsHref, telHref, waHref } from "../lib/utils";

const EASE = [0.22, 1, 0.36, 1] as const;

const marqueeWords = [
  "Confort",
  "Sérénité",
  "Hospitalité",
  "Élégance",
  "Authenticité",
  "Proximité",
];

function Marquee() {
  const loop = [...marqueeWords, ...marqueeWords];
  return (
    <div className="overflow-hidden border-y border-gold/25 bg-coal py-5" aria-hidden>
      <div className="flex w-max items-center motion-safe:animate-marquee">
        {loop.map((word, i) => (
          <span key={`${word}-${i}`} className="flex items-center">
            <span className="px-8 font-display text-2xl text-sand/90 italic md:px-12 md:text-3xl">
              {word}
            </span>
            <Diamond className="h-2.5 w-2.5 text-gold/80" />
          </span>
        ))}
      </div>
    </div>
  );
}

const teaserTiles = [
  { image: gallery[1], span: "md:col-span-5 md:row-span-2", box: "aspect-[4/3] md:aspect-auto md:h-full" },
  { image: gallery[3], span: "md:col-span-4", box: "aspect-[4/3]" },
  { image: gallery[6], span: "md:col-span-3", box: "aspect-[4/3]" },
  { image: gallery[0], span: "md:col-span-4", box: "aspect-[4/3]" },
  { image: gallery[8], span: "md:col-span-3", box: "aspect-[4/3]" },
];

export default function Home() {
  usePageMeta(
    "Blanc Lux Hôtel Béoumi | Hôtel à Béoumi, Côte d'Ivoire",
    hotel.description,
  );

  return (
    <>
      {/* ═══════════════ HERO ═══════════════ */}
      <section className="relative flex min-h-[100svh] flex-col justify-end overflow-hidden bg-coal">
        <div className="absolute inset-0" aria-hidden>
          <img
            src={IMAGES.hero}
            alt=""
            className="h-full w-full object-cover motion-safe:animate-kenburns"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-coal/90 via-coal/25 to-coal/50" />
        </div>

        <p
          className="absolute top-1/2 right-8 hidden -translate-y-1/2 text-[11px] tracking-[0.6em] text-ivory/45 uppercase [writing-mode:vertical-rl] lg:block"
          aria-hidden
        >
          Béoumi · Côte d'Ivoire
        </p>

        <div className="relative mx-auto w-full max-w-7xl px-6 pt-40 md:px-10">
          <motion.div
            initial={{ opacity: 0, y: 34 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, ease: EASE }}
          >
            <Eyebrow tone="light">Bienvenue à Béoumi</Eyebrow>
            <h1 className="mt-6 font-display text-[2.75rem] leading-[1.02] text-ivory sm:text-6xl md:text-7xl lg:text-[5.2rem]">
              <SplitTitle text="Votre escale de" delay={0.15} />
              <br />
              <span className="text-gold italic">
                <SplitTitle text="confort à Béoumi" delay={0.42} />
              </span>
            </h1>
            <motion.p
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.95, duration: 0.8, ease: EASE }}
              className="mt-7 max-w-xl text-[15px] leading-relaxed text-ivory/80 md:text-base"
            >
              Découvrez Blanc Lux Hôtel, un lieu pensé pour vous offrir confort, sérénité et une
              expérience chaleureuse au cœur de Béoumi.
            </motion.p>
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1.1, duration: 0.8, ease: EASE }}
              className="mt-10 flex flex-wrap gap-4"
            >
              <ButtonLink to="/reservation" variant="gold">
                Réserver votre séjour
              </ButtonLink>
              <ButtonLink to="/hotel" variant="light">
                Découvrir l'hôtel
              </ButtonLink>
            </motion.div>
          </motion.div>

          {/* Bandeau bas du hero */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.35, duration: 0.9 }}
            className="mt-16 hidden grid-cols-[1fr_1fr_auto] items-center gap-8 border-t border-ivory/15 py-6 md:grid"
          >
            <p className="flex items-center gap-2.5 text-[13px] text-ivory/70">
              <MapPin className="h-4 w-4 text-gold" aria-hidden />
              {hotel.address.line}, {hotel.address.city}
            </p>
            <a
              href={telHref(hotel.phone)}
              className="link-gold flex w-fit items-center gap-2.5 text-[13px] font-semibold text-ivory/85"
            >
              <Phone className="h-4 w-4 text-gold" aria-hidden />
              {hotel.phone}
            </a>
            <p className="flex items-center gap-4 text-[11px] font-bold tracking-[0.3em] text-ivory/55 uppercase">
              Défiler pour découvrir
              <motion.span
                aria-hidden
                animate={{ scaleY: [0.2, 1, 0.2], originY: [0, 0, 1] }}
                transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
                className="block h-8 w-px bg-gold"
              />
            </p>
          </motion.div>
        </div>
      </section>

      <Marquee />

      {/* ═══════════════ PRÉSENTATION ═══════════════ */}
      <section className="relative overflow-hidden bg-ivory py-24 lg:py-32">
        <span
          aria-hidden
          className="pointer-events-none absolute top-10 -left-6 font-display text-[11rem] leading-none text-sand italic select-none"
        >
          B
        </span>

        <div className="relative mx-auto grid max-w-7xl items-center gap-16 px-6 md:px-10 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <Reveal>
              <Eyebrow>L'hôtel</Eyebrow>
              <h2 className="mt-5 font-display text-4xl leading-[1.05] text-ink md:text-6xl">
                <SplitTitle text="Bienvenue au" />
                <br />
                <span className="text-brass italic">
                  <SplitTitle text="Blanc Lux Hôtel" delay={0.25} />
                </span>
              </h2>
            </Reveal>
            <Reveal delay={0.15}>
              <p className="mt-7 text-[15px] leading-relaxed text-ash">
                Au Carrefour Château, en plein cœur de Béoumi, Blanc Lux Hôtel vous accueille dans
                un cadre pensé pour le repos : des chambres soignées, des espaces calmes et une
                équipe attentive, pour les voyageurs de passage comme pour les séjours prolongés.
              </p>
              <p className="mt-4 text-[15px] leading-relaxed text-ash">
                Professionnels en déplacement, familles, couples ou visiteurs de la région : chacun
                trouve ici une escale simple, chaleureuse et confortable, à l'image de
                l'hospitalité ivoirienne.
              </p>
            </Reveal>
            <Reveal delay={0.25}>
              <ul className="mt-8 space-y-3.5">
                {[
                  "Au Carrefour Château, au cœur de Béoumi",
                  "Réservation simple, par téléphone ou WhatsApp",
                  "Un accueil chaleureux, à l'ivoirienne",
                ].map((line) => (
                  <li key={line} className="flex items-center gap-3.5 text-[15px] font-medium text-ink/80">
                    <Diamond className="h-2 w-2 shrink-0 text-gold" />
                    {line}
                  </li>
                ))}
              </ul>
              <div className="mt-10 flex flex-wrap items-center gap-6">
                <ButtonLink to="/hotel" variant="ink">
                  Découvrir notre hôtel
                </ButtonLink>
                <a
                  href={telHref(hotel.phone)}
                  className="link-gold text-[11px] font-bold tracking-[0.2em] text-brass uppercase"
                >
                  Appeler l'hôtel
                </a>
              </div>
            </Reveal>
          </div>

          {/* Composition d'images asymétrique */}
          <div className="relative lg:col-span-7">
            <Reveal delay={0.1} className="group relative ml-6 md:ml-14">
              <div className="absolute inset-0 translate-x-4 translate-y-4 border border-gold/60" aria-hidden />
              <div className="relative overflow-hidden">
                <img
                  src={IMAGES.lobby}
                  alt="Espace d'accueil du Blanc Lux Hôtel (photo d'illustration)"
                  loading="lazy"
                  className="aspect-[4/5] w-full object-cover transition-transform duration-[1600ms] ease-out group-hover:scale-[1.05] md:aspect-[5/6]"
                />
              </div>
            </Reveal>
            <Reveal
              delay={0.3}
              className="absolute -bottom-10 -left-2 w-40 md:w-56"
            >
              <img
                src={IMAGES.detail}
                alt="Détail de literie et touche dorée (photo d'illustration)"
                loading="lazy"
                className="-rotate-3 border-[6px] border-ivory object-cover shadow-[0_18px_50px_rgba(23,23,23,0.22)] transition-transform duration-500 hover:rotate-0"
              />
            </Reveal>
          </div>
        </div>
      </section>

      {/* ═══════════════ CHAMBRES ═══════════════ */}
      <section className="bg-sand/45 py-24 lg:py-32">
        <div className="mx-auto max-w-7xl px-6 md:px-10">
          <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
            <Reveal>
              <Eyebrow>Chambres & suites</Eyebrow>
              <h2 className="mt-5 max-w-2xl font-display text-4xl leading-[1.05] text-ink md:text-6xl">
                <SplitTitle text="Des espaces pensés pour votre confort" />
              </h2>
            </Reveal>
            <Reveal delay={0.15} className="max-w-xs">
              <p className="text-sm leading-relaxed text-ash italic">
                Catégories et tarifs présentés à titre indicatif —{" "}
                <Link to="/chambres" className="link-gold font-semibold text-brass not-italic">
                  détails des chambres
                </Link>
              </p>
            </Reveal>
          </div>

          <div className="mt-14 space-y-10">
            {rooms.map((room, i) => (
              <Reveal key={room.id} delay={i * 0.08}>
                <RoomCard room={room} flip={i % 2 === 1} />
              </Reveal>
            ))}
          </div>

          <Reveal className="mt-12 flex flex-wrap justify-center gap-4">
            <ButtonLink to="/chambres" variant="outline">
              Voir toutes les chambres
            </ButtonLink>
            <ButtonLink to="/reservation" variant="gold">
              Réserver votre séjour
            </ButtonLink>
          </Reveal>
        </div>
      </section>

      {/* ═══════════════ SERVICES ═══════════════ */}
      <section className="bg-ivory py-24 lg:py-32">
        <div className="mx-auto max-w-7xl px-6 md:px-10">
          <Reveal>
            <Eyebrow>Services</Eyebrow>
            <div className="mt-5 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
              <h2 className="max-w-xl font-display text-4xl leading-[1.05] text-ink md:text-6xl">
                <SplitTitle text="Une attention de chaque instant" />
              </h2>
              <p className="max-w-xs text-sm leading-relaxed text-ash italic">
                Liste indicative — les services proposés par l'hôtel seront confirmés prochainement.
              </p>
            </div>
          </Reveal>

          <div className="mt-14 grid gap-x-14 md:grid-cols-2">
            {services.map((service, i) => {
              const Icon = serviceIcons[service.icon];
              return (
                <Reveal key={service.title} delay={(i % 2) * 0.08}>
                  <div className="group -mx-3 flex gap-5 border-t border-ink/10 px-3 py-7 transition-colors duration-300 hover:bg-white">
                    <span className="pt-1 font-display text-xl text-brass italic">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <Icon
                      className="mt-1 h-6 w-6 shrink-0 text-brass transition-colors duration-300 group-hover:text-gold"
                      aria-hidden
                    />
                    <div>
                      <h3 className="font-display text-2xl font-medium text-ink transition-transform duration-300 group-hover:translate-x-1">
                        {service.title}
                      </h3>
                      <p className="mt-2 text-sm leading-relaxed text-ash">{service.description}</p>
                    </div>
                  </div>
                </Reveal>
              );
            })}
          </div>

          <Reveal className="mt-10">
            <ButtonLink to="/services" variant="outline">
              Tous nos services
            </ButtonLink>
          </Reveal>
        </div>
      </section>

      {/* ═══════════════ GALERIE (teaser sombre) ═══════════════ */}
      <section className="bg-coal py-24 lg:py-32">
        <div className="mx-auto max-w-7xl px-6 md:px-10">
          <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
            <Reveal>
              <Eyebrow tone="light">Galerie</Eyebrow>
              <h2 className="mt-5 font-display text-4xl leading-[1.05] text-ivory md:text-6xl">
                <SplitTitle text="Un aperçu de votre futur séjour" />
              </h2>
            </Reveal>
            <Reveal delay={0.15}>
              <Link
                to="/galerie"
                className="group flex w-fit items-center gap-2.5 text-[11px] font-bold tracking-[0.24em] text-gold uppercase"
              >
                <span className="link-gold">Explorer la galerie</span>
                <ArrowUpRight
                  className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  aria-hidden
                />
              </Link>
            </Reveal>
          </div>

          <div className="mt-14 grid gap-3 md:grid-cols-12 md:grid-rows-2 md:gap-4">
            {teaserTiles.map(({ image, span, box }, i) => (
              <Reveal key={image.src + i} delay={i * 0.07} className={span}>
                <Link
                  to="/galerie"
                  aria-label={`Voir la galerie — ${image.caption}`}
                  className={`group relative block overflow-hidden ${box}`}
                >
                  <img
                    src={image.src}
                    alt={image.alt}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-[1300ms] ease-out group-hover:scale-[1.06]"
                  />
                  <div className="absolute inset-0 bg-coal/0 transition-colors duration-500 group-hover:bg-coal/35" aria-hidden />
                  <p className="absolute bottom-4 left-5 flex translate-y-2 items-center gap-2 text-[11px] font-bold tracking-[0.22em] text-ivory uppercase opacity-0 transition-all duration-500 group-hover:translate-y-0 group-hover:opacity-100">
                    {image.caption}
                    <ArrowUpRight className="h-3.5 w-3.5 text-gold" aria-hidden />
                  </p>
                </Link>
              </Reveal>
            ))}
          </div>

          <p className="mt-6 text-[12px] text-ivory/40 italic">
            Photos d'illustration — les visuels officiels de l'hôtel seront publiés prochainement.
          </p>
        </div>
      </section>

      {/* ═══════════════ BÉOUMI ═══════════════ */}
      <section className="bg-ivory py-24 lg:py-32">
        <div className="mx-auto grid max-w-7xl items-center gap-16 px-6 md:px-10 lg:grid-cols-2">
          <Reveal className="group relative order-2 mr-6 lg:order-1 md:mr-14">
            <div className="absolute inset-0 -translate-x-4 translate-y-4 border border-gold/60" aria-hidden />
            <div className="relative overflow-hidden">
              <img
                src={IMAGES.beoumi}
                alt="Paysage aux environs de Béoumi (photo d'illustration)"
                loading="lazy"
                className="aspect-[16/11] w-full object-cover transition-transform duration-[1600ms] ease-out group-hover:scale-[1.05]"
              />
            </div>
          </Reveal>
          <div className="order-1 lg:order-2">
            <Reveal>
              <Eyebrow>La destination</Eyebrow>
              <h2 className="mt-5 font-display text-4xl leading-[1.05] text-ink md:text-6xl">
                <SplitTitle text="Découvrez Béoumi" />
              </h2>
            </Reveal>
            <Reveal delay={0.15}>
              <p className="mt-7 text-[15px] leading-relaxed text-ash">
                Posée au centre de la Côte d'Ivoire, Béoumi est une ville à taille humaine, entre
                paysages de savane, grands espaces et vie locale authentique. On y vient pour le
                travail, la famille ou la route — et l'on y reste pour la tranquillité.
              </p>
              <p className="mt-4 text-[15px] leading-relaxed text-ash">
                Depuis l'hôtel, partez à la découverte de la région : marchés, artisanat, nature et
                hospitalité locale. Notre équipe se fera un plaisir de vous orienter.
              </p>
            </Reveal>
            <Reveal delay={0.25}>
              <div className="mt-8 flex flex-wrap gap-2.5">
                {["Nature", "Culture", "Marchés", "Saveurs locales"].map((chip) => (
                  <span
                    key={chip}
                    className="rounded-[3px] border border-ink/15 px-4 py-2 text-[11px] font-bold tracking-[0.18em] text-ink/65 uppercase transition-colors duration-300 hover:border-gold hover:text-brass"
                  >
                    {chip}
                  </span>
                ))}
              </div>
              <div className="mt-10">
                <ButtonLink to="/bienvenue-a-beoumi" variant="ink">
                  Bienvenue à Béoumi
                </ButtonLink>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* ═══════════════ LOCALISATION ═══════════════ */}
      <section className="bg-sand/60 py-24 lg:py-32">
        <div className="mx-auto grid max-w-7xl gap-14 px-6 md:px-10 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <Reveal>
              <Eyebrow>Localisation</Eyebrow>
              <h2 className="mt-5 font-display text-4xl leading-[1.05] text-ink md:text-6xl">
                <SplitTitle text="Nous trouver" />
              </h2>
            </Reveal>
            <Reveal delay={0.15}>
              <address className="mt-8 text-[15px] leading-loose text-ink/80 not-italic">
                <span className="font-display text-2xl font-medium text-ink">{hotel.name}</span>
                <br />
                <span className="flex items-center gap-2.5 pt-2">
                  <MapPin className="h-4 w-4 text-brass" aria-hidden />
                  {hotel.address.line}
                </span>
                <span className="flex items-center gap-2.5">
                  <span className="w-4" aria-hidden />
                  {hotel.address.city}, {hotel.address.country}
                </span>
                <a
                  href={telHref(hotel.phone)}
                  className="link-gold mt-2 flex w-fit items-center gap-2.5 font-semibold text-ink"
                >
                  <Phone className="h-4 w-4 text-brass" aria-hidden />
                  {hotel.phone}
                </a>
              </address>
              <div className="mt-9 flex flex-wrap gap-3.5">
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
                <ButtonLink href={mapsHref(hotel.mapsQuery)} variant="outline" arrow={false} className="gap-2.5">
                  <Navigation2 className="h-3.5 w-3.5" aria-hidden /> Itinéraire
                </ButtonLink>
              </div>
            </Reveal>
          </div>
          <Reveal delay={0.2} className="lg:col-span-7">
            <div className="overflow-hidden border border-ink/10 bg-white shadow-[0_2px_28px_rgba(23,23,23,0.06)]">
              <iframe
                title="Carte indicative — Béoumi, Côte d'Ivoire"
                src={hotel.mapEmbedUrl}
                className="h-[320px] w-full md:h-[420px]"
                loading="lazy"
              />
            </div>
            <p className="mt-3 text-[12px] text-ash italic">
              Carte indicative centrée sur Béoumi — l'emplacement exact de l'hôtel sera précisé
              prochainement. Repère : Carrefour Château.
            </p>
          </Reveal>
        </div>
      </section>

      {/* ═══════════════ CTA ═══════════════ */}
      <CtaBand
        title="Prêt pour votre escale à Béoumi ?"
        subtitle="Envoyez votre demande de réservation : l'équipe vous recontacte personnellement par téléphone ou WhatsApp."
        actions={
          <>
            <ButtonLink to="/reservation" variant="gold">
              Réserver votre séjour
            </ButtonLink>
            <ButtonLink href={telHref(hotel.phone)} variant="light" arrow={false}>
              {hotel.phone}
            </ButtonLink>
          </>
        }
      />
    </>
  );
}
