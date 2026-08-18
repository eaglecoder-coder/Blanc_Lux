import { motion } from "framer-motion";
import type { ReactNode } from "react";
import { Link } from "react-router-dom";
import { ArrowRight, Info } from "lucide-react";
import { cn } from "../lib/utils";

const EASE = [0.22, 1, 0.36, 1] as const;

/* ─────────────── Apparition au scroll ─────────────── */
export function Reveal({
  children,
  delay = 0,
  y = 28,
  className,
}: {
  children: ReactNode;
  delay?: number;
  y?: number;
  className?: string;
}) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-70px" }}
      transition={{ duration: 0.85, delay, ease: EASE }}
    >
      {children}
    </motion.div>
  );
}

/* ─────── Titre avec révélation mot à mot (masque) ─────── */
export function SplitTitle({
  text,
  className,
  delay = 0,
}: {
  text: string;
  className?: string;
  delay?: number;
}) {
  return (
    <span className={cn("inline-block", className)} aria-label={text} role="text">
      {text.split(" ").map((word, i) => (
        <span
          key={`${word}-${i}`}
          aria-hidden
          className="inline-block overflow-hidden pb-[0.14em] -mb-[0.14em] align-bottom"
        >
          <motion.span
            className="inline-block will-change-transform"
            initial={{ y: "118%" }}
            whileInView={{ y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.9, delay: delay + i * 0.07, ease: EASE }}
          >
            {word}
            {"\u00A0"}
          </motion.span>
        </span>
      ))}
    </span>
  );
}

/* ─────────────── Étiquette de section ─────────────── */
export function Eyebrow({
  children,
  tone = "dark",
  className,
}: {
  children: ReactNode;
  tone?: "dark" | "light";
  className?: string;
}) {
  return (
    <p
      className={cn(
        "flex items-center gap-3 text-[11px] font-bold tracking-[0.3em] uppercase",
        tone === "light" ? "text-gold" : "text-brass",
        className,
      )}
    >
      <span className="h-px w-10 bg-gold" aria-hidden />
      {children}
    </p>
  );
}

/* ─────────────── Boutons ─────────────── */
const buttonVariants = {
  gold: "bg-gold text-ink hover:bg-brass hover:text-ivory",
  ink: "bg-ink text-ivory hover:bg-gold hover:text-ink",
  outline: "border border-ink/25 text-ink hover:border-gold hover:text-brass",
  light: "border border-ivory/45 text-ivory hover:bg-ivory hover:text-ink hover:border-ivory",
  whatsapp: "bg-[#1faf57] text-ivory hover:bg-[#178a45]",
};

export function ButtonLink({
  to,
  href,
  variant = "gold",
  children,
  className,
  arrow = true,
}: {
  to?: string;
  href?: string;
  variant?: keyof typeof buttonVariants;
  children: ReactNode;
  className?: string;
  arrow?: boolean;
}) {
  const classes = cn(
    "group inline-flex items-center justify-center gap-3 rounded-[3px] px-7 py-4 text-[11px] font-bold tracking-[0.22em] uppercase transition-all duration-300",
    buttonVariants[variant],
    className,
  );
  const inner = (
    <>
      <span>{children}</span>
      {arrow && (
        <ArrowRight
          className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-1"
          aria-hidden
        />
      )}
    </>
  );
  if (to) {
    return (
      <Link to={to} className={classes}>
        {inner}
      </Link>
    );
  }
  return (
    <a href={href} target="_blank" rel="noopener noreferrer" className={classes}>
      {inner}
    </a>
  );
}

/* ─────────────── Logo ─────────────── */
export function Logo({ tone = "light" }: { tone?: "light" | "dark" }) {
  return (
    <Link to="/" className="group flex items-center gap-3" aria-label="Blanc Lux Hôtel — accueil">
      <span
        className={cn(
          "flex h-10 w-10 shrink-0 items-center justify-center border border-gold font-display text-[17px] font-semibold text-gold transition-transform duration-500 group-hover:rotate-[4deg]",
        )}
        aria-hidden
      >
        BL
      </span>
      <span className="flex flex-col leading-none">
        <span
          className={cn(
            "text-[15px] font-extrabold tracking-[0.3em]",
            tone === "light" ? "text-ivory" : "text-ink",
          )}
        >
          BLANC&nbsp;LUX
        </span>
        <span className="mt-1.5 text-[8px] font-bold tracking-[0.42em] text-gold">
          HÔTEL&nbsp;·&nbsp;BÉOUMI
        </span>
      </span>
    </Link>
  );
}

/* ─────────────── Note « à confirmer » ─────────────── */
export function InfoNote({ children }: { children: ReactNode }) {
  return (
    <div className="flex items-start gap-3 rounded-[3px] border-l-2 border-gold bg-sand/55 px-5 py-4 text-sm leading-relaxed text-ink/75">
      <Info className="mt-0.5 h-4 w-4 shrink-0 text-brass" aria-hidden />
      <p>{children}</p>
    </div>
  );
}

/* ─────────────── Bandeau CTA réutilisable ─────────────── */
export function CtaBand({
  title,
  subtitle,
  actions,
}: {
  title: string;
  subtitle?: string;
  actions: ReactNode;
}) {
  return (
    <section className="relative overflow-hidden bg-coal">
      <span
        aria-hidden
        className="pointer-events-none absolute -top-16 right-0 font-display text-[26rem] leading-none text-ivory/[0.03] select-none"
      >
        BL
      </span>
      <div className="relative mx-auto flex max-w-7xl flex-col gap-10 px-6 py-20 md:flex-row md:items-center md:justify-between md:px-10 lg:py-24">
        <Reveal>
          <Eyebrow tone="light">Blanc Lux Hôtel</Eyebrow>
          <h2 className="mt-5 font-display text-4xl leading-[1.05] text-ivory md:text-5xl">
            <SplitTitle text={title} />
          </h2>
          {subtitle && <p className="mt-4 max-w-md text-[15px] leading-relaxed text-ivory/60">{subtitle}</p>}
        </Reveal>
        <Reveal delay={0.12} className="flex flex-wrap gap-4">
          {actions}
        </Reveal>
      </div>
    </section>
  );
}
