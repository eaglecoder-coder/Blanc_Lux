import { MessageCircle, Phone } from "lucide-react";
import PageHero from "../components/PageHero";
import { usePageMeta } from "../components/Seo";
import { ButtonLink, CtaBand, Eyebrow, InfoNote, Reveal, SplitTitle } from "../components/ui";
import { serviceIcons } from "../components/icons";
import { hotel, IMAGES, services } from "../data/hotel";
import { telHref, waHref } from "../lib/utils";

const steps = [
  {
    title: "Appelez ou écrivez",
    text: "Un coup de fil ou un message WhatsApp suffit pour exprimer votre besoin.",
  },
  {
    title: "Précisez votre demande",
    text: "Service en chambre, conseil, organisation : l'équipe note tout avec attention.",
  },
  {
    title: "On s'occupe du reste",
    text: "Vous profitez de votre séjour, nous veillons au détail.",
  },
];

export default function ServicesPage() {
  usePageMeta(
    "Nos services | Blanc Lux Hôtel Béoumi",
    "Les services du Blanc Lux Hôtel à Béoumi : un aperçu des attentions proposées pendant votre séjour. Liste indicative à confirmer auprès de l'hôtel.",
  );

  return (
    <>
      <PageHero
        image={IMAGES.lobby}
        alt="Réception du Blanc Lux Hôtel (photo d'illustration)"
        eyebrow="Nos services"
        title="Une attention de chaque instant"
        description="Le service, à la manière de Béoumi : simple, chaleureux et toujours disponible."
      />

      <section className="bg-ivory py-20 lg:py-28">
        <div className="mx-auto max-w-7xl px-6 md:px-10">
          <Reveal>
            <InfoNote>
              Cette liste présente les services envisagés à titre indicatif. Les services
              effectivement proposés par l'hôtel seront confirmés prochainement — n'hésitez pas à
              appeler pour toute question précise.
            </InfoNote>
          </Reveal>

          <div className="mt-14">
            {services.map((service, i) => {
              const Icon = serviceIcons[service.icon];
              return (
                <Reveal key={service.title} delay={0.03}>
                  <div className="group -mx-4 grid items-baseline gap-3 border-t border-ink/10 px-4 py-8 transition-colors duration-300 hover:bg-white md:grid-cols-12 md:gap-6">
                    <span className="font-display text-xl text-brass italic md:col-span-1">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <span className="hidden md:col-span-1 md:block">
                      <Icon
                        className="h-7 w-7 text-brass transition-colors duration-300 group-hover:text-gold"
                        aria-hidden
                      />
                    </span>
                    <h2 className="font-display text-2xl font-medium text-ink transition-transform duration-300 group-hover:translate-x-1.5 md:col-span-4 md:text-3xl">
                      {service.title}
                    </h2>
                    <p className="text-[14px] leading-relaxed text-ash md:col-span-6">
                      {service.description}
                    </p>
                  </div>
                </Reveal>
              );
            })}
            <div className="border-t border-ink/10" aria-hidden />
          </div>
        </div>
      </section>

      {/* ───── Comment demander ───── */}
      <section className="bg-sand/45 py-24 lg:py-28">
        <div className="mx-auto max-w-7xl px-6 md:px-10">
          <Reveal>
            <Eyebrow>Comment ça se passe</Eyebrow>
            <h2 className="mt-5 max-w-2xl font-display text-4xl leading-[1.05] text-ink md:text-5xl">
              <SplitTitle text="Demander, c'est simple" />
            </h2>
          </Reveal>
          <div className="mt-14 grid gap-12 md:grid-cols-3">
            {steps.map((step, i) => (
              <Reveal key={step.title} delay={i * 0.1}>
                <div className="border-t-2 border-gold pt-6">
                  <p className="font-display text-5xl text-gold/60 italic">{i + 1}</p>
                  <h3 className="mt-4 font-display text-2xl font-medium text-ink">{step.title}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-ash">{step.text}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <CtaBand
        title="Besoin de quelque chose ? Demandez."
        subtitle="L'équipe du Blanc Lux Hôtel est à votre écoute, par téléphone ou WhatsApp."
        actions={
          <>
            <ButtonLink href={telHref(hotel.phone)} variant="gold" arrow={false} className="gap-2.5">
              <Phone className="h-3.5 w-3.5" aria-hidden /> Appeler l'hôtel
            </ButtonLink>
            <ButtonLink
              href={waHref(hotel.whatsappNumber, `Bonjour ${hotel.name}, j'aimerais me renseigner sur vos services.`)}
              variant="whatsapp"
              arrow={false}
              className="gap-2.5"
            >
              <MessageCircle className="h-3.5 w-3.5" aria-hidden /> WhatsApp
            </ButtonLink>
          </>
        }
      />
    </>
  );
}
