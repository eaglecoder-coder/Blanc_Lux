import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { NavLink, useLocation } from "react-router-dom";
import { MapPin, Phone, X } from "lucide-react";
import { hotel, nav } from "../data/hotel";
import { cn, telHref } from "../lib/utils";
import { ButtonLink, Logo } from "./ui";

const EASE = [0.22, 1, 0.36, 1] as const;

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  /* Ferme le menu mobile à chaque navigation */
  useEffect(() => setOpen(false), [location.pathname]);

  /* Bloque le scroll quand le menu est ouvert */
  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  const solid = scrolled;

  return (
    <>
      <header
        className={cn(
          "fixed inset-x-0 top-0 z-50 transition-all duration-500",
          solid
            ? "border-b border-ink/8 bg-ivory/92 shadow-[0_1px_24px_rgba(23,23,23,0.06)] backdrop-blur-md"
            : "border-b border-ivory/10 bg-gradient-to-b from-coal/60 to-transparent",
        )}
      >
        {/* Barre fine d'informations (desktop, disparaît au scroll) */}
        <div
          className={cn(
            "hidden overflow-hidden border-b border-ivory/10 transition-all duration-500 lg:block",
            solid ? "max-h-0 opacity-0" : "max-h-10 opacity-100",
          )}
        >
          <div className="mx-auto flex max-w-7xl items-center justify-between px-10 py-2 text-[11px] tracking-[0.14em] text-ivory/75">
            <span className="flex items-center gap-2">
              <MapPin className="h-3 w-3 text-gold" aria-hidden />
              {hotel.address.full}
            </span>
            <a
              href={telHref(hotel.phone)}
              className="link-gold flex items-center gap-2 uppercase font-semibold text-ivory/90"
            >
              <Phone className="h-3 w-3 text-gold" aria-hidden />
              {hotel.phone}
            </a>
          </div>
        </div>

        <div
          className={cn(
            "mx-auto flex max-w-7xl items-center justify-between px-6 transition-all duration-500 md:px-10",
            solid ? "py-3" : "py-5",
          )}
        >
          <Logo tone={solid ? "dark" : "light"} />

          {/* Navigation desktop */}
          <nav aria-label="Navigation principale" className="hidden items-center gap-7 lg:flex">
            {nav.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                className={({ isActive }) =>
                  cn(
                    "link-gold pb-0.5 text-[12px] font-bold tracking-[0.16em] uppercase transition-colors duration-300",
                    solid
                      ? isActive
                        ? "text-brass"
                        : "text-ink/70 hover:text-ink"
                      : isActive
                        ? "text-gold"
                        : "text-ivory/80 hover:text-ivory",
                  )
                }
              >
                {item.label}
              </NavLink>
            ))}
          </nav>

          <div className="flex items-center gap-3">
            <ButtonLink
              to="/reservation"
              variant={solid ? "ink" : "gold"}
              arrow={false}
              className="hidden px-6 py-3 sm:inline-flex"
            >
              Réserver
            </ButtonLink>

            {/* Burger mobile */}
            <button
              type="button"
              onClick={() => setOpen(true)}
              aria-label="Ouvrir le menu"
              aria-expanded={open}
              className={cn(
                "flex h-11 w-11 flex-col items-center justify-center gap-[7px] lg:hidden",
                solid ? "text-ink" : "text-ivory",
              )}
            >
              <span className="block h-px w-7 bg-current" aria-hidden />
              <span className="block h-px w-5 self-end mr-2 bg-current" aria-hidden />
              <span className="block h-px w-7 bg-current" aria-hidden />
            </button>
          </div>
        </div>
      </header>

      {/* ───────── Menu mobile plein écran ───────── */}
      <AnimatePresence>
        {open && (
          <motion.div
            key="mobile-menu"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.35 }}
            className="fixed inset-0 z-[70] flex flex-col bg-coal text-ivory"
            role="dialog"
            aria-modal="true"
            aria-label="Menu de navigation"
          >
            <div className="flex items-center justify-between px-6 py-5">
              <Logo tone="light" />
              <button
                type="button"
                onClick={() => setOpen(false)}
                aria-label="Fermer le menu"
                className="flex h-11 w-11 items-center justify-center border border-ivory/20 text-ivory transition-colors hover:border-gold hover:text-gold"
              >
                <X className="h-5 w-5" aria-hidden />
              </button>
            </div>

            <nav aria-label="Navigation mobile" className="flex flex-1 flex-col justify-center gap-1 px-8">
              {nav.map((item, i) => (
                <motion.div
                  key={item.to}
                  initial={{ opacity: 0, x: -24 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.08 + i * 0.05, duration: 0.5, ease: EASE }}
                >
                  <NavLink
                    to={item.to}
                    className={({ isActive }) =>
                      cn(
                        "group flex items-baseline gap-4 border-b border-ivory/8 py-4 font-display text-4xl transition-colors",
                        isActive ? "text-gold" : "text-ivory hover:text-gold",
                      )
                    }
                  >
                    <span className="text-[10px] font-body font-bold tracking-[0.3em] text-gold/70">
                      0{i + 1}
                    </span>
                    {item.label}
                  </NavLink>
                </motion.div>
              ))}
              <motion.div
                initial={{ opacity: 0, x: -24 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.5, duration: 0.5, ease: EASE }}
                className="mt-8"
              >
                <ButtonLink to="/reservation" variant="gold" className="w-full">
                  Réserver votre séjour
                </ButtonLink>
              </motion.div>
            </nav>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.6 }}
              className="border-t border-ivory/10 px-8 py-6 text-sm text-ivory/60"
            >
              <p className="flex items-center gap-2">
                <MapPin className="h-3.5 w-3.5 text-gold" aria-hidden /> {hotel.address.full}
              </p>
              <a
                href={telHref(hotel.phone)}
                className="mt-2 flex items-center gap-2 font-semibold text-ivory"
              >
                <Phone className="h-3.5 w-3.5 text-gold" aria-hidden /> {hotel.phone}
              </a>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
