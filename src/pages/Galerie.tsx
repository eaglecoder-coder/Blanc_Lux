import { useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ZoomIn } from "lucide-react";
import PageHero from "../components/PageHero";
import { usePageMeta } from "../components/Seo";
import { Eyebrow, Reveal } from "../components/ui";
import Lightbox from "../components/Lightbox";
import { gallery, galleryCategories, IMAGES } from "../data/hotel";
import type { GalleryCategory } from "../data/hotel";
import { cn } from "../lib/utils";

export default function Galerie() {
  const [filter, setFilter] = useState<GalleryCategory | "tous">("tous");
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const filtered = useMemo(
    () => (filter === "tous" ? gallery : gallery.filter((g) => g.category === filter)),
    [filter],
  );

  usePageMeta(
    "Galerie | Blanc Lux Hôtel Béoumi",
    "Découvrez le Blanc Lux Hôtel en images : chambres, espaces communs, extérieur et environnement de Béoumi.",
  );

  return (
    <>
      <PageHero
        compact
        image={IMAGES.terrasse}
        alt="Terrasse du Blanc Lux Hôtel en soirée (photo d'illustration)"
        eyebrow="Galerie"
        title="L'hôtel en images"
        description="Chambres, espaces communs, extérieur et environs : un premier regard sur votre futur séjour."
      />

      <section className="bg-ivory py-20 lg:py-28">
        <div className="mx-auto max-w-7xl px-6 md:px-10">
          <Reveal>
            <Eyebrow>Explorer</Eyebrow>
            <p className="mt-4 max-w-xl text-sm leading-relaxed text-ash italic">
              Visuels d'illustration du prototype — les photographies officielles de l'établissement
              les remplaceront très bientôt.
            </p>
          </Reveal>

          {/* Filtres */}
          <div
            className="mt-8 flex flex-wrap gap-2.5"
            role="tablist"
            aria-label="Filtrer la galerie par catégorie"
          >
            {galleryCategories.map((cat) => {
              const count =
                cat.id === "tous"
                  ? gallery.length
                  : gallery.filter((g) => g.category === cat.id).length;
              const active = filter === cat.id;
              return (
                <button
                  key={cat.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setFilter(cat.id)}
                  className={cn(
                    "rounded-[3px] border px-4 py-2.5 text-[11px] font-bold tracking-[0.16em] uppercase transition-all duration-300",
                    active
                      ? "border-ink bg-ink text-ivory"
                      : "border-ink/20 text-ink/60 hover:border-gold hover:text-brass",
                  )}
                >
                  {cat.label}
                  <span className={cn("ml-2 font-display text-sm italic", active ? "text-gold" : "text-brass/70")}>
                    {count}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Mosaïque éditoriale */}
          <motion.div layout className="mt-10 columns-1 gap-4 sm:columns-2 lg:columns-3">
            <AnimatePresence mode="popLayout">
              {filtered.map((image, i) => (
                <motion.figure
                  layout
                  key={image.src}
                  initial={{ opacity: 0, y: 18 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.96 }}
                  transition={{ duration: 0.45, delay: (i % 6) * 0.04 }}
                  className="group relative mb-4 break-inside-avoid overflow-hidden"
                >
                  <button
                    type="button"
                    onClick={() => setLightboxIndex(i)}
                    aria-label={`Agrandir : ${image.caption}`}
                    className="block w-full cursor-zoom-in"
                  >
                    <img
                      src={image.src}
                      alt={image.alt}
                      loading="lazy"
                      className={cn(
                        "w-full object-cover transition-transform duration-[1200ms] ease-out group-hover:scale-[1.05]",
                        image.portrait ? "aspect-[3/4]" : "aspect-[4/3]",
                      )}
                    />
                    <span className="absolute inset-0 bg-coal/0 transition-colors duration-500 group-hover:bg-coal/35" aria-hidden />
                    <span className="absolute inset-x-0 bottom-0 flex translate-y-2 items-center justify-between p-4 opacity-0 transition-all duration-500 group-hover:translate-y-0 group-hover:opacity-100">
                      <span className="text-[11px] font-bold tracking-[0.2em] text-ivory uppercase">
                        {image.caption}
                      </span>
                      <ZoomIn className="h-4 w-4 text-gold" aria-hidden />
                    </span>
                  </button>
                </motion.figure>
              ))}
            </AnimatePresence>
          </motion.div>

          <p className="mt-4 text-center text-[12px] text-ash italic">
            {filtered.length} visuel{filtered.length > 1 ? "s" : ""} — cliquez sur une image pour
            l'explorer en plein écran.
          </p>
        </div>
      </section>

      <AnimatePresence>
        {lightboxIndex !== null && (
          <Lightbox
            images={filtered}
            index={lightboxIndex}
            onClose={() => setLightboxIndex(null)}
            onIndex={setLightboxIndex}
          />
        )}
      </AnimatePresence>
    </>
  );
}
