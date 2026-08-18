import { useCallback, useEffect } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import type { GalleryImage } from "../data/hotel";

export default function Lightbox({
  images,
  index,
  onClose,
  onIndex,
}: {
  images: GalleryImage[];
  index: number;
  onClose: () => void;
  onIndex: (i: number) => void;
}) {
  const count = images.length;
  const image = images[index];

  const prev = useCallback(() => onIndex((index - 1 + count) % count), [index, count, onIndex]);
  const next = useCallback(() => onIndex((index + 1) % count), [index, count, onIndex]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowLeft") prev();
      if (e.key === "ArrowRight") next();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [onClose, prev, next]);

  useEffect(() => {
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = "";
    };
  }, []);

  return (
    <motion.div
      role="dialog"
      aria-modal="true"
      aria-label={`Photo ${index + 1} sur ${count} — ${image.caption}`}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.3 }}
      className="fixed inset-0 z-[80] flex flex-col bg-coal/[0.97] backdrop-blur-sm"
      onClick={onClose}
    >
      {/* Barre supérieure */}
      <div className="flex items-center justify-between px-5 py-4 md:px-8">
        <p className="font-display text-lg text-ivory/80 italic">
          <span className="text-gold">{index + 1}</span>
          <span className="mx-2 text-ivory/40">/</span>
          {count}
        </p>
        <button
          type="button"
          onClick={onClose}
          aria-label="Fermer la galerie"
          className="flex h-11 w-11 items-center justify-center border border-ivory/25 text-ivory transition-colors hover:border-gold hover:text-gold"
        >
          <X className="h-5 w-5" aria-hidden />
        </button>
      </div>

      {/* Image */}
      <div
        className="relative flex flex-1 items-center justify-center px-4 pb-4 md:px-20"
        onClick={(e) => e.stopPropagation()}
      >
        <AnimatePresence mode="wait">
          <motion.figure
            key={index}
            initial={{ opacity: 0, x: 36 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -36 }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            className="flex max-h-full flex-col items-center"
          >
            <img
              src={image.src}
              alt={image.alt}
              className="max-h-[72vh] w-auto max-w-full border border-ivory/10 object-contain shadow-2xl"
            />
            <figcaption className="mt-4 text-center text-sm text-ivory/60">
              {image.caption}
              <span className="ml-2 text-[10px] tracking-[0.2em] text-gold/70 uppercase">
                Photo d'illustration
              </span>
            </figcaption>
          </motion.figure>
        </AnimatePresence>

        <button
          type="button"
          onClick={prev}
          aria-label="Photo précédente"
          className="absolute left-2 top-1/2 flex h-12 w-12 -translate-y-1/2 items-center justify-center border border-ivory/20 bg-coal/60 text-ivory transition-all hover:border-gold hover:text-gold md:left-6"
        >
          <ChevronLeft className="h-5 w-5" aria-hidden />
        </button>
        <button
          type="button"
          onClick={next}
          aria-label="Photo suivante"
          className="absolute right-2 top-1/2 flex h-12 w-12 -translate-y-1/2 items-center justify-center border border-ivory/20 bg-coal/60 text-ivory transition-all hover:border-gold hover:text-gold md:right-6"
        >
          <ChevronRight className="h-5 w-5" aria-hidden />
        </button>
      </div>
    </motion.div>
  );
}
