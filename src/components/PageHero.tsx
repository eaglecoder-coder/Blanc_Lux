import { motion } from "framer-motion";
import { Eyebrow, SplitTitle } from "./ui";
import { cn } from "../lib/utils";

const EASE = [0.22, 1, 0.36, 1] as const;

export default function PageHero({
  image,
  alt,
  eyebrow,
  title,
  description,
  compact = false,
}: {
  image: string;
  alt: string;
  eyebrow: string;
  title: string;
  description?: string;
  compact?: boolean;
}) {
  return (
    <section
      className={cn(
        "relative flex items-end overflow-hidden bg-coal",
        compact ? "min-h-[48vh]" : "min-h-[62vh]",
      )}
    >
      <div className="absolute inset-0" aria-hidden>
        <img
          src={image}
          alt={alt}
          className="h-full w-full object-cover motion-safe:animate-kenburns"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-coal/90 via-coal/30 to-coal/55" />
      </div>

      <div className="relative mx-auto w-full max-w-7xl px-6 pt-44 pb-14 md:px-10 md:pb-20">
        <motion.div
          initial={{ opacity: 0, y: 26 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, ease: EASE }}
        >
          <Eyebrow tone="light">{eyebrow}</Eyebrow>
          <h1 className="mt-5 max-w-4xl font-display text-5xl leading-[1.02] text-ivory md:text-7xl">
            <SplitTitle text={title} delay={0.1} />
          </h1>
          {description && (
            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.35, ease: EASE }}
              className="mt-6 max-w-xl text-[15px] leading-relaxed text-ivory/75"
            >
              {description}
            </motion.p>
          )}
        </motion.div>
      </div>

      {/* Liseré doré bas */}
      <span className="absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-transparent via-gold/70 to-transparent" aria-hidden />
    </section>
  );
}
