import { BedDouble, Check, Ruler, Users } from "lucide-react";
import type { Room } from "../data/hotel";
import { cn, formatPrice, telHref } from "../lib/utils";
import { hotel } from "../data/hotel";
import { ButtonLink } from "./ui";

export default function RoomCard({
  room,
  flip = false,
  detailed = false,
}: {
  room: Room;
  flip?: boolean;
  detailed?: boolean;
}) {
  const hasMeta = room.capacity || room.size || room.bed;

  return (
    <article
      id={`chambre-${room.id}`}
      className="group grid overflow-hidden rounded-[4px] border border-ink/10 bg-white/70 shadow-[0_2px_28px_rgba(23,23,23,0.05)] transition-shadow duration-500 hover:shadow-[0_10px_44px_rgba(23,23,23,0.1)] lg:grid-cols-12"
    >
      {/* Visuel */}
      <div className={cn("relative overflow-hidden lg:col-span-7", flip && "lg:order-2")}>
        <img
          src={room.image}
          alt={room.alt}
          loading="lazy"
          className="aspect-[4/3] h-full w-full object-cover transition-transform duration-[1400ms] ease-out group-hover:scale-[1.06] lg:aspect-auto lg:min-h-[420px]"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-coal/45 via-transparent to-transparent opacity-70" aria-hidden />
        {!room.confirmed && (
          <span className="absolute top-4 left-4 bg-ink/85 px-3 py-1.5 text-[10px] font-bold tracking-[0.22em] text-gold uppercase">
            Informations à confirmer
          </span>
        )}
        <p className="absolute bottom-4 left-5 font-display text-xl text-ivory italic">
          {room.tagline}
        </p>
      </div>

      {/* Contenu */}
      <div className={cn("flex flex-col p-8 lg:col-span-5 lg:p-10", flip && "lg:order-1")}>
        <h3 className="font-display text-3xl font-medium text-ink md:text-4xl">{room.name}</h3>

        <p className="mt-3 text-[14px] leading-relaxed text-ash">{room.description}</p>

        {/* Caractéristiques */}
        <div className="mt-5 flex flex-wrap gap-x-6 gap-y-2 text-[12px] font-semibold tracking-[0.08em] text-ink/60 uppercase">
          {hasMeta ? (
            <>
              {room.capacity && (
                <span className="flex items-center gap-2">
                  <Users className="h-4 w-4 text-brass" aria-hidden /> {room.capacity}
                </span>
              )}
              {room.size && (
                <span className="flex items-center gap-2">
                  <Ruler className="h-4 w-4 text-brass" aria-hidden /> {room.size}
                </span>
              )}
              {room.bed && (
                <span className="flex items-center gap-2">
                  <BedDouble className="h-4 w-4 text-brass" aria-hidden /> {room.bed}
                </span>
              )}
            </>
          ) : (
            <span className="text-ash/80 normal-case tracking-normal italic">
              Capacité, superficie et literie à confirmer
            </span>
          )}
        </div>

        {/* Équipements */}
        {detailed ? (
          <ul className="mt-6 grid grid-cols-1 gap-2 sm:grid-cols-2">
            {room.amenities.map((a) => (
              <li key={a} className="flex items-center gap-2.5 text-sm text-ink/75">
                <Check className="h-4 w-4 shrink-0 text-brass" aria-hidden />
                {a}
              </li>
            ))}
          </ul>
        ) : (
          <div className="mt-6 flex flex-wrap gap-2">
            {room.amenities.map((a) => (
              <span
                key={a}
                className="rounded-[3px] border border-ink/12 bg-ivory px-3 py-1.5 text-[11px] font-semibold tracking-[0.06em] text-ink/65"
              >
                {a}
              </span>
            ))}
          </div>
        )}

        <div className="mt-auto pt-8">
          <div className="flex items-end justify-between border-t border-ink/10 pt-6">
            <div>
              <p className="text-[10px] font-bold tracking-[0.24em] text-ash uppercase">
                {room.price == null ? "Tarif" : "À partir de"}
              </p>
              <p className="mt-1 font-display text-2xl font-semibold text-ink">
                {formatPrice(room.price, room.currency)}
              </p>
            </div>
            <div className="flex flex-col items-end gap-2">
              <ButtonLink
                to={detailed ? `/reservation?chambre=${room.id}` : `/chambres#chambre-${room.id}`}
                variant="ink"
                className="px-5 py-3"
              >
                {detailed ? "Réserver cette chambre" : "Voir la chambre"}
              </ButtonLink>
              {detailed && (
                <a
                  href={telHref(hotel.phone)}
                  className="link-gold text-[11px] font-bold tracking-[0.14em] text-brass uppercase"
                >
                  ou appeler l'hôtel
                </a>
              )}
            </div>
          </div>
        </div>
      </div>
    </article>
  );
}
