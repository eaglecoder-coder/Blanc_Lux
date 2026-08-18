import { usePageMeta } from "../components/Seo";
import { ButtonLink, Reveal } from "../components/ui";
import { Diamond } from "../components/icons";

export default function NotFound() {
  usePageMeta("Page introuvable | Blanc Lux Hôtel Béoumi");

  return (
    <section className="flex min-h-[92svh] items-center bg-ivory">
      <div className="mx-auto max-w-7xl px-6 py-40 text-center md:px-10">
        <Reveal>
          <p className="flex items-center justify-center gap-4">
            <Diamond className="h-2.5 w-2.5 text-gold" />
            <span className="text-[11px] font-bold tracking-[0.4em] text-brass uppercase">
              Blanc Lux Hôtel
            </span>
            <Diamond className="h-2.5 w-2.5 text-gold" />
          </p>
          <h1 className="mt-6 font-display text-[7rem] leading-none text-ink md:text-[11rem]">
            4<span className="text-gold italic">0</span>4
          </h1>
          <p className="mx-auto mt-6 max-w-md font-display text-2xl text-ink/80 italic md:text-3xl">
            Cette page s'est égarée loin de Béoumi…
          </p>
          <p className="mx-auto mt-4 max-w-md text-sm leading-relaxed text-ash">
            L'adresse demandée n'existe pas ou a été déplacée. Revenez à l'accueil pour poursuivre
            votre visite.
          </p>
          <div className="mt-10 flex flex-wrap justify-center gap-4">
            <ButtonLink to="/" variant="ink">
              Retour à l'accueil
            </ButtonLink>
            <ButtonLink to="/reservation" variant="outline">
              Réserver un séjour
            </ButtonLink>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
