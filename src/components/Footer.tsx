import { Link } from "react-router-dom";
import { Mail, MapPin, Phone } from "lucide-react";
import { hotel, nav } from "../data/hotel";
import { telHref } from "../lib/utils";

export default function Footer() {
  const hasSocial = Object.values(hotel.social).some(Boolean);

  return (
    <footer className="relative overflow-hidden bg-coal text-ivory">
      <span className="block h-px w-full bg-gradient-to-r from-transparent via-gold/60 to-transparent" aria-hidden />

      <div className="mx-auto grid max-w-7xl gap-14 px-6 py-16 md:grid-cols-2 md:px-10 lg:grid-cols-[1.4fr_1fr_1.2fr_1fr] lg:py-20">
        {/* Marque */}
        <div>
          <p className="font-display text-3xl font-medium">
            Blanc <span className="italic text-gold">Lux</span> Hôtel
          </p>
          <p className="mt-4 max-w-xs text-sm leading-relaxed text-ivory/55">
            {hotel.tagline}. Un lieu pensé pour offrir confort, sérénité et une expérience
            chaleureuse au cœur de Béoumi.
          </p>
          <p className="mt-6 text-[10px] font-bold tracking-[0.3em] text-gold/70 uppercase">
            Béoumi · Côte d'Ivoire
          </p>
        </div>

        {/* Navigation */}
        <nav aria-label="Navigation pied de page">
          <h2 className="text-[11px] font-bold tracking-[0.28em] text-ivory/45 uppercase">Navigation</h2>
          <ul className="mt-5 space-y-2.5">
            {[...nav, { label: "Réservation", to: "/reservation" }].map((item) => (
              <li key={item.to}>
                <Link
                  to={item.to}
                  className="link-gold text-sm text-ivory/70 transition-colors hover:text-gold"
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        {/* Contact */}
        <div>
          <h2 className="text-[11px] font-bold tracking-[0.28em] text-ivory/45 uppercase">Contact</h2>
          <ul className="mt-5 space-y-3.5 text-sm text-ivory/70">
            <li className="flex items-start gap-3">
              <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-gold" aria-hidden />
              <span>
                {hotel.address.line}
                <br />
                {hotel.address.city}, {hotel.address.country}
              </span>
            </li>
            <li>
              <a href={telHref(hotel.phone)} className="flex items-center gap-3 hover:text-gold">
                <Phone className="h-4 w-4 shrink-0 text-gold" aria-hidden />
                {hotel.phone}
              </a>
            </li>
            <li className="flex items-center gap-3">
              <Mail className="h-4 w-4 shrink-0 text-gold" aria-hidden />
              {hotel.email ? (
                <a href={`mailto:${hotel.email}`} className="hover:text-gold">
                  {hotel.email}
                </a>
              ) : (
                <span className="italic text-ivory/40">Adresse e-mail à venir</span>
              )}
            </li>
          </ul>
        </div>

        {/* Réseaux + horaires */}
        <div>
          <h2 className="text-[11px] font-bold tracking-[0.28em] text-ivory/45 uppercase">Réseaux sociaux</h2>
          {hasSocial ? (
            <ul className="mt-5 space-y-2.5 text-sm text-ivory/70">
              {hotel.social.facebook && (
                <li>
                  <a href={hotel.social.facebook} target="_blank" rel="noopener noreferrer" className="hover:text-gold">
                    Facebook
                  </a>
                </li>
              )}
              {hotel.social.instagram && (
                <li>
                  <a href={hotel.social.instagram} target="_blank" rel="noopener noreferrer" className="hover:text-gold">
                    Instagram
                  </a>
                </li>
              )}
              {hotel.social.tiktok && (
                <li>
                  <a href={hotel.social.tiktok} target="_blank" rel="noopener noreferrer" className="hover:text-gold">
                    TikTok
                  </a>
                </li>
              )}
            </ul>
          ) : (
            <p className="mt-5 text-sm leading-relaxed text-ivory/40 italic">
              Nos profils officiels seront disponibles prochainement.
            </p>
          )}
          <h2 className="mt-8 text-[11px] font-bold tracking-[0.28em] text-ivory/45 uppercase">Réception</h2>
          <p className="mt-3 text-sm text-ivory/60">
            {hotel.receptionHours || <span className="italic text-ivory/40">Horaires à confirmer</span>}
          </p>
        </div>
      </div>

      <div className="border-t border-ivory/10">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-3 px-6 py-6 text-[12px] text-ivory/40 md:flex-row md:px-10">
          <p>© 2026 Blanc Lux Hôtel. Tous droits réservés.</p>
          <div className="flex items-center gap-6">
            <Link to="/mentions-legales" className="link-gold hover:text-gold">
              Mentions légales
            </Link>
            <Link to="/politique-confidentialite" className="link-gold hover:text-gold">
              Politique de confidentialité
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
