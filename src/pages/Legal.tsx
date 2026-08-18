import { Link } from "react-router-dom";
import { ArrowLeft } from "lucide-react";
import PageHero from "../components/PageHero";
import { usePageMeta } from "../components/Seo";
import { Reveal } from "../components/ui";
import { Diamond } from "../components/icons";
import { hotel, IMAGES, legalContent } from "../data/hotel";

export default function LegalPage({ kind }: { kind: "mentions" | "privacy" }) {
  const content = legalContent[kind];
  usePageMeta(`${content.title} | Blanc Lux Hôtel Béoumi`);

  return (
    <>
      <PageHero
        compact
        image={IMAGES.facade}
        alt="Blanc Lux Hôtel, Béoumi (photo d'illustration)"
        eyebrow="Informations légales"
        title={content.title}
        description={`Dernière mise à jour : ${content.updated}`}
      />

      <section className="bg-ivory py-20 lg:py-28">
        <div className="mx-auto max-w-3xl px-6 md:px-0">
          <Reveal>
            <Link
              to="/"
              className="group inline-flex items-center gap-2.5 text-[11px] font-bold tracking-[0.22em] text-brass uppercase"
            >
              <ArrowLeft className="h-3.5 w-3.5 transition-transform group-hover:-translate-x-1" aria-hidden />
              Retour à l'accueil
            </Link>
          </Reveal>

          <div className="mt-10 space-y-12">
            {content.sections.map((section, i) => (
              <Reveal key={section.heading} delay={i * 0.04}>
                <article>
                  <h2 className="flex items-center gap-3.5 font-display text-2xl font-medium text-ink md:text-3xl">
                    <Diamond className="h-2 w-2 shrink-0 text-gold" />
                    {section.heading}
                  </h2>
                  <p className="mt-4 text-[15px] leading-relaxed text-ash">{section.body}</p>
                </article>
              </Reveal>
            ))}
          </div>

          <Reveal className="mt-16 border-t border-ink/10 pt-8">
            <p className="text-sm leading-relaxed text-ash">
              <span className="font-semibold text-ink">{hotel.name}</span> — {hotel.address.full} ·{" "}
              <a href={`tel:${hotel.phone.replace(/\s/g, "")}`} className="link-gold text-brass">
                {hotel.phone}
              </a>
            </p>
          </Reveal>
        </div>
      </section>
    </>
  );
}
