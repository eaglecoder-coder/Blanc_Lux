/**
 * ════════════════════════════════════════════════════════════════
 *  DONNÉES CENTRALISÉES — BLANC LUX HÔTEL · BÉOUMI
 * ════════════════════════════════════════════════════════════════
 *  Toute l'information du site vit dans ce fichier.
 *  Pour mettre à jour le site (coordonnées, chambres, tarifs,
 *  photos, services…), modifiez uniquement ce fichier :
 *  aucun composant React n'a besoin d'être touché.
 *
 *  Convention :
 *   • confirmed: true   → information officielle vérifiée
 *   • confirmed: false  → information provisoire, à confirmer
 *   • price: null       → tarif non communiqué ("Sur demande")
 */

/* ─────────────────────────── VISUELS ─────────────────────────── */
/* Photos de prototype. Remplacez simplement chaque URL par les
   photos officielles (ex. : "/images/hero.webp"). */
export const IMAGES = {
  hero: "https://image.qwenlm.ai/generated-images/0ff32b00-9a3d-4e6c-a922-51ef12dbfacf/_result.png",
  facade: "https://image.qwenlm.ai/generated-images/5e099b06-23ed-471a-8e3b-ed127eae0a6f/_result.png",
  lobby: "https://image.qwenlm.ai/generated-images/953cdc7a-724f-4246-a584-a9105f23dd26/_result.png",
  roomStandard: "https://image.qwenlm.ai/generated-images/0ccfe31d-7291-402e-a301-8b25bef0e0aa/_result.png",
  roomDeluxe: "https://image.qwenlm.ai/generated-images/88edc292-3000-4664-9a9e-646083d34b18/_result.png",
  roomSuite: "https://image.qwenlm.ai/generated-images/ab34f616-585d-4503-a1da-9d1d5a6df123/_result.png",
  restaurant: "https://image.qwenlm.ai/generated-images/eb0c61ae-8e62-442e-8598-e14289a6a2d7/_result.png",
  terrasse: "https://image.qwenlm.ai/generated-images/d867f355-631d-459e-a454-963a3026b3ae/_result.png",
  beoumi: "https://image.qwenlm.ai/generated-images/2a994163-b408-4aee-bbe5-c36c8e8b60ed/_result.png",
  detail: "https://image.qwenlm.ai/generated-images/6ac19ef1-368a-4161-91e7-e659154972c5/_result.png",
} as const;

/* ─────────────────────────── L'HÔTEL ─────────────────────────── */
export const hotel = {
  name: "Blanc Lux Hôtel",
  shortName: "Blanc Lux",
  city: "Béoumi",
  region: "Centre de la Côte d'Ivoire",
  country: "Côte d'Ivoire",
  tagline: "Votre escale de confort à Béoumi",
  description:
    "Découvrez Blanc Lux Hôtel à Béoumi, en Côte d'Ivoire. Un cadre confortable et accueillant pour vos séjours, déplacements professionnels et escapades.",
  address: {
    line: "Carrefour Château",
    city: "Béoumi",
    country: "Côte d'Ivoire",
    full: "Carrefour Château, Béoumi, Côte d'Ivoire",
  },
  phone: "+225 07 11 60 24 60",
  /** Numéro au format international, utilisé pour tel: et wa.me */
  whatsappNumber: "2250711602460",
  /** À renseigner avec l'adresse officielle */
  email: "" as string,
  /** À renseigner (ex. : "Tous les jours · 24h/24") */
  receptionHours: "" as string,
  /** À renseigner dès que les coordonnées GPS officielles sont disponibles */
  coordinates: { lat: null as number | null, lng: null as number | null },
  /** Requête utilisée pour le bouton « Itinéraire » (Google Maps) */
  mapsQuery: "Blanc Lux Hôtel, Carrefour Château, Béoumi, Côte d'Ivoire",
  /** Carte indicative centrée sur Béoumi (OpenStreetMap) */
  mapEmbedUrl:
    "https://www.openstreetmap.org/export/embed.html?bbox=-5.648%2C7.624%2C-5.512%2C7.724&layer=mapnik&marker=7.6744%2C-5.5803",
  /** À renseigner avec les profils officiels uniquement */
  social: {
    facebook: "" as string,
    instagram: "" as string,
    tiktok: "" as string,
  },
  provisionalNotice:
    "Certaines informations de cette page sont présentées à titre indicatif et seront confirmées prochainement par l'établissement.",
};

/* ─────────────────────────── NAVIGATION ───────────────────────── */
export const nav = [
  { label: "Accueil", to: "/" },
  { label: "L'hôtel", to: "/hotel" },
  { label: "Chambres", to: "/chambres" },
  { label: "Services", to: "/services" },
  { label: "Galerie", to: "/galerie" },
  { label: "Béoumi", to: "/bienvenue-a-beoumi" },
  { label: "Contact", to: "/contact" },
];

/* ─────────────────────── CHAMBRES & SUITES ────────────────────── */
export interface Room {
  id: string;
  name: string;
  tagline: string;
  description: string;
  /** null → tarif non communiqué, affiché « Sur demande » */
  price: number | null;
  currency: string;
  /** null → information à confirmer */
  capacity: string | null;
  size: string | null;
  bed: string | null;
  amenities: string[];
  image: string;
  alt: string;
  featured?: boolean;
  /** false → catégorie présentée à titre indicatif */
  confirmed: boolean;
}

export const rooms: Room[] = [
  {
    id: "standard",
    name: "Chambre Standard",
    tagline: "L'essentiel, avec soin",
    description:
      "Une chambre chaleureuse et fonctionnelle, pensée pour les voyageurs qui recherchent un repos simple et confortable à Béoumi.",
    price: null,
    currency: "FCFA",
    capacity: null,
    size: null,
    bed: null,
    amenities: ["Literie soignée", "Salle d'eau privative", "Climatisation", "Wi-Fi"],
    image: IMAGES.roomStandard,
    alt: "Chambre Standard du Blanc Lux Hôtel (photo d'illustration)",
    confirmed: false,
  },
  {
    id: "deluxe",
    name: "Chambre Deluxe",
    tagline: "Espace et sérénité",
    description:
      "Plus spacieuse, la Deluxe offre un coin détente et une atmosphère apaisante, idéale pour les séjours de plusieurs nuits.",
    price: null,
    currency: "FCFA",
    capacity: null,
    size: null,
    bed: null,
    amenities: ["Literie soignée", "Coin détente", "Salle d'eau privative", "Climatisation", "Wi-Fi"],
    image: IMAGES.roomDeluxe,
    alt: "Chambre Deluxe du Blanc Lux Hôtel (photo d'illustration)",
    confirmed: false,
  },
  {
    id: "suite-blanc-lux",
    name: "Suite Blanc Lux",
    tagline: "L'expérience signature",
    description:
      "La suite signature de la maison : un espace de vie séparé, des matériaux choisis et une lumière douce pour un séjour d'exception.",
    price: null,
    currency: "FCFA",
    capacity: null,
    size: null,
    bed: null,
    amenities: ["Espace salon privé", "Literie soignée", "Salle d'eau privative", "Climatisation", "Wi-Fi"],
    image: IMAGES.roomSuite,
    alt: "Suite Blanc Lux (photo d'illustration)",
    featured: true,
    confirmed: false,
  },
];

/* ─────────────────────────── SERVICES ─────────────────────────── */
export type ServiceIcon =
  | "wifi"
  | "clim"
  | "parking"
  | "reception"
  | "restaurant"
  | "roomService"
  | "cleaning"
  | "security"
  | "laundry"
  | "tv";

export interface Service {
  icon: ServiceIcon;
  title: string;
  description: string;
  /** false → service affiché à titre indicatif, à confirmer */
  confirmed: boolean;
}

export const services: Service[] = [
  {
    icon: "wifi",
    title: "Wi-Fi",
    description: "Une connexion pour rester relié, travailler ou partager vos moments de séjour.",
    confirmed: false,
  },
  {
    icon: "clim",
    title: "Climatisation",
    description: "Des chambres fraîches et confortables, quelle que soit la saison.",
    confirmed: false,
  },
  {
    icon: "parking",
    title: "Parking",
    description: "Un stationnement pratique à proximité immédiate de l'hôtel.",
    confirmed: false,
  },
  {
    icon: "reception",
    title: "Réception attentive",
    description: "Une équipe à votre écoute pour votre arrivée, vos demandes et vos conseils sur Béoumi.",
    confirmed: false,
  },
  {
    icon: "restaurant",
    title: "Restauration",
    description: "De quoi vous restaurer sur place, entre saveurs locales et cuisine soignée.",
    confirmed: false,
  },
  {
    icon: "roomService",
    title: "Service en chambre",
    description: "La possibilité de profiter de votre chambre jusqu'au bout, en toute tranquillité.",
    confirmed: false,
  },
  {
    icon: "cleaning",
    title: "Entretien quotidien",
    description: "Des espaces entretenus avec exigence, pour une propreté irréprochable.",
    confirmed: false,
  },
  {
    icon: "security",
    title: "Sécurité",
    description: "Un cadre serein pour dormir l'esprit tranquille, seul, en couple ou en famille.",
    confirmed: false,
  },
];

/* ─────────────────────────── GALERIE ──────────────────────────── */
export type GalleryCategory =
  | "chambres"
  | "exterieur"
  | "communs"
  | "restauration"
  | "environnement";

export interface GalleryImage {
  src: string;
  alt: string;
  category: GalleryCategory;
  caption: string;
  portrait?: boolean;
}

export const galleryCategories: { id: GalleryCategory | "tous"; label: string }[] = [
  { id: "tous", label: "Tous" },
  { id: "chambres", label: "Chambres" },
  { id: "exterieur", label: "Extérieur" },
  { id: "communs", label: "Espaces communs" },
  { id: "restauration", label: "Restauration" },
  { id: "environnement", label: "Environnement" },
];

export const gallery: GalleryImage[] = [
  { src: IMAGES.hero, alt: "Chambre baignée de lumière dorée", category: "chambres", caption: "Une chambre pensée pour le repos", portrait: false },
  { src: IMAGES.lobby, alt: "Réception et espace d'accueil", category: "communs", caption: "L'accueil, premier moment du séjour", portrait: true },
  { src: IMAGES.roomDeluxe, alt: "Chambre Deluxe avec coin détente", category: "chambres", caption: "La Chambre Deluxe", portrait: false },
  { src: IMAGES.restaurant, alt: "Espace de restauration", category: "restauration", caption: "Une table chaleureuse", portrait: false },
  { src: IMAGES.facade, alt: "Façade de l'hôtel au crépuscule", category: "exterieur", caption: "L'hôtel, le soir", portrait: false },
  { src: IMAGES.detail, alt: "Détail de literie et touche dorée", category: "chambres", caption: "Le soin du détail", portrait: true },
  { src: IMAGES.terrasse, alt: "Terrasse extérieure en soirée", category: "exterieur", caption: "La terrasse, à la tombée du jour", portrait: false },
  { src: IMAGES.roomSuite, alt: "Suite avec espace salon", category: "chambres", caption: "La Suite Blanc Lux", portrait: false },
  { src: IMAGES.beoumi, alt: "Paysage de savane aux environs de Béoumi", category: "environnement", caption: "Les environs de Béoumi", portrait: false },
  { src: IMAGES.roomStandard, alt: "Chambre Standard cosy", category: "chambres", caption: "La Chambre Standard", portrait: false },
];

/* ────────────────────── DÉCOUVRIR BÉOUMI ──────────────────────── */
export interface NearbyPlace {
  id: string;
  name: string;
  category: "nature" | "culture" | "marches" | "evenements";
  description: string;
  /** null → distance à confirmer */
  distance: string | null;
  confirmed: boolean;
}

export const nearbyCategories = {
  nature: { label: "Nature & grands espaces" },
  culture: { label: "Culture & découverte" },
  marches: { label: "Marchés & saveurs" },
  evenements: { label: "Événements & vie locale" },
} as const;

export const nearbyPlaces: NearbyPlace[] = [
  {
    id: "bandama",
    name: "Le fleuve Bandama",
    category: "nature",
    description:
      "Le grand fleuve qui traverse la région offre des paysages paisibles, propices à la contemplation.",
    distance: null,
    confirmed: false,
  },
  {
    id: "kossou",
    name: "Le lac de Kossou",
    category: "nature",
    description:
      "L'un des plus grands plans d'eau de Côte d'Ivoire, aux portes de la région de Béoumi.",
    distance: null,
    confirmed: false,
  },
  {
    id: "savane",
    name: "Savanes et paysages du centre",
    category: "nature",
    description:
      "Les teintes dorées du centre ivoirien, à découvrir au fil des routes autour de Béoumi.",
    distance: null,
    confirmed: false,
  },
  {
    id: "marche",
    name: "Marché de Béoumi",
    category: "marches",
    description:
      "Le cœur vivant de la ville : produits locaux, artisanat et ambiance authentique.",
    distance: null,
    confirmed: false,
  },
  {
    id: "artisanat",
    name: "Artisanat local",
    category: "culture",
    description:
      "Tissage, vannerie, sculpture : la région de Béoumi possède un savoir-faire à découvrir.",
    distance: null,
    confirmed: false,
  },
  {
    id: "festivites",
    name: "Festivités locales",
    category: "evenements",
    description:
      "Fêtes traditionnelles et événements culturels rythment la vie de la région au fil de l'année.",
    distance: null,
    confirmed: false,
  },
];

/* ─────────────────────── NOS ENGAGEMENTS ──────────────────────── */
export const values = [
  {
    title: "Confort",
    text: "Des chambres pensées pour le repos : literie soignée, calme et douceur de vivre.",
  },
  {
    title: "Propreté",
    text: "Une exigence de chaque instant, dans les chambres comme dans les espaces communs.",
  },
  {
    title: "Sérénité",
    text: "Un cadre apaisant, à l'écart de l'agitation, pour vraiment se ressourcer.",
  },
  {
    title: "Hospitalité",
    text: "L'accueil chaleureux qui fait la renommée de la Côte d'Ivoire, tout simplement.",
  },
  {
    title: "Proximité",
    text: "Au carrefour Château, au cœur de Béoumi : tout est simple, tout est proche.",
  },
];

/* ─────────────────────────── PAGES LÉGALES ────────────────────── */
export interface LegalSection {
  heading: string;
  body: string;
}

export const legalContent = {
  mentions: {
    title: "Mentions légales",
    updated: "Janvier 2026",
    sections: [
      {
        heading: "Éditeur du site",
        body: "Blanc Lux Hôtel — Carrefour Château, Béoumi, Côte d'Ivoire. Téléphone : +225 07 11 60 24 60. Les informations complémentaires d'immatriculation seront ajoutées dès leur communication officielle.",
      },
      {
        heading: "Directeur de la publication",
        body: "La direction de Blanc Lux Hôtel (information à compléter).",
      },
      {
        heading: "Hébergement",
        body: "Les coordonnées de l'hébergeur du site seront renseignées lors de la mise en production.",
      },
      {
        heading: "Propriété intellectuelle",
        body: "L'ensemble des contenus du site (textes, visuels, logo, charte graphique) est protégé. Toute reproduction, totale ou partielle, sans autorisation écrite préalable est interdite. Les photographies actuellement présentées sont des visuels d'illustration et ne constituent pas un document contractuel.",
      },
      {
        heading: "Responsabilité",
        body: "Les informations publiées sur ce site sont fournies à titre indicatif et peuvent évoluer. Les tarifs, équipements et services définitifs seront confirmés directement par l'établissement.",
      },
      {
        heading: "Contact",
        body: "Pour toute question relative au site : Blanc Lux Hôtel, Carrefour Château, Béoumi, Côte d'Ivoire — +225 07 11 60 24 60.",
      },
    ] as LegalSection[],
  },
  privacy: {
    title: "Politique de confidentialité",
    updated: "Janvier 2026",
    sections: [
      {
        heading: "Objet",
        body: "La présente politique décrit la manière dont Blanc Lux Hôtel traite les données personnelles collectées via son site internet.",
      },
      {
        heading: "Données collectées",
        body: "Lors d'une demande de réservation ou de contact, nous collectons uniquement les informations nécessaires au traitement de votre demande : nom, coordonnées, dates de séjour et message. Aucune donnée bancaire n'est collectée sur ce site.",
      },
      {
        heading: "Utilisation des données",
        body: "Vos données servent exclusivement à répondre à votre demande (confirmation, échange sur votre séjour). Elles ne sont ni vendues, ni cédées à des tiers.",
      },
      {
        heading: "Vos droits",
        body: "Vous disposez d'un droit d'accès, de rectification et de suppression de vos données. Pour l'exercer, contactez-nous au +225 07 11 60 24 60 ou à l'adresse de l'hôtel : Carrefour Château, Béoumi, Côte d'Ivoire.",
      },
      {
        heading: "Conservation",
        body: "Les données sont conservées uniquement le temps nécessaire au traitement de votre demande, puis supprimées.",
      },
    ] as LegalSection[],
  },
};

/* ────────────────────────── RÉSERVATION ───────────────────────── */
export const reservationSteps = [
  {
    title: "Envoyez votre demande",
    text: "Remplissez le formulaire : elle est transmise directement à l'équipe via WhatsApp.",
  },
  {
    title: "Confirmation par l'hôtel",
    text: "L'équipe vous recontacte par téléphone ou WhatsApp pour confirmer disponibilité et tarif.",
  },
  {
    title: "Bienvenue à Béoumi",
    text: "À votre arrivée au Carrefour Château, il ne vous reste plus qu'à profiter.",
  },
];
