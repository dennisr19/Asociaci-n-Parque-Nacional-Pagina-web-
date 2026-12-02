import type { Locale } from "@/config/home";

export type TourId =
  | "tour-basico"
  | "tour-regular"
  | "tour-deluxe"
  | "tour-atardeceres"
  | "tour-nocturno"
  | "tour-privado";

export type Tour = {
  id: TourId;
  name: string;
  summary: string;
  facts: readonly string[];
  includes: readonly string[];
  note?: string;
  alt: string;
};

type ToursCopy = {
  eyebrow: string;
  title: string;
  description: string;
  includesLabel: string;
  details: string;
  book: string;
  message: string;
  items: readonly Tour[];
};

export const tours: Record<Locale, ToursCopy> = {
  es: {
    eyebrow: "Tours",
    title: "Elige cómo explorar Manuel Antonio",
    description:
      "Recorridos guiados por el Parque Nacional Manuel Antonio con guías certificados por el I.C.T., para grupos o de forma privada.",
    includesLabel: "Incluye",
    details: "Ver detalles",
    book: "Reservar este tour",
    message: "Hola, me gustaría información sobre el",
    items: [
      {
        id: "tour-basico",
        name: "Tour Básico Grupal",
        summary:
          "Caminata guiada por los principales senderos del parque, con un guía certificado que te ayudará a identificar y observar su extraordinaria flora y fauna.",
        facts: ["2 horas", "Hasta 10 personas por guía"],
        includes: [
          "Guía oficial certificado por el I.C.T.",
          "Servicio de casilleros",
          "Póliza de seguros",
          "Tiempo libre en la playa",
        ],
        note: "La entrada al parque no está incluida.",
        alt: "Perezoso de tres dedos descansando entre las ramas",
      },
      {
        id: "tour-regular",
        name: "Tour Regular Grupal",
        summary:
          "La caminata guiada por el parque con la entrada incluida, y al terminar, frutas y bebidas para disfrutar antes de quedarte en la playa.",
        facts: ["2 horas", "Hasta 10 personas por guía"],
        includes: [
          "Entrada al Parque Nacional",
          "Frutas y bebidas después del tour",
          "Servicio de casilleros",
          "Póliza de seguros",
          "Tiempo libre en la playa",
        ],
        alt: "Mono cariblanco sentado en un árbol en Quepos",
      },
      {
        id: "tour-deluxe",
        name: "Tour Deluxe Grupal",
        summary:
          "Nuestra experiencia más completa: entrada, frutas y bebidas y transporte de una vía, para que solo te preocupes por disfrutar el parque.",
        facts: ["2 horas", "Hasta 10 personas por guía"],
        includes: [
          "Entrada al Parque Nacional",
          "Frutas y bebidas después del tour",
          "Transporte de una vía",
          "Servicio de casilleros",
          "Póliza de seguros",
        ],
        alt: "Vista aérea de la playa Manuel Antonio rodeada de bosque",
      },
      {
        id: "tour-atardeceres",
        name: "Tour Exclusivo de Atardeceres",
        summary:
          "Un recorrido exclusivo para disfrutar de un hermoso atardecer y observar la biodiversidad del parque en uno de los momentos más especiales del día.",
        facts: ["Duración por confirmar", "Del 1 de noviembre al 30 de abril"],
        includes: [
          "Entrada al Parque Nacional",
          "Guía bilingüe",
          "Tiempo de playa",
          "Botella de agua",
          "Servicio de casilleros",
        ],
        alt: "Atardecer naranja sobre el Pacífico central",
      },
      {
        id: "tour-nocturno",
        name: "Tour Exclusivo Nocturno",
        summary:
          "Una caminata nocturna para sumergirte en la oscuridad del bosque tropical lluvioso y descubrir los sonidos de la vida silvestre nocturna.",
        facts: ["2 horas", "Hasta 6 personas por guía", "Del 1 de noviembre al 30 de abril"],
        includes: [
          "Entrada al Parque Nacional",
          "Botellas de agua",
          "Servicio de casilleros",
          "Póliza de seguros",
        ],
        note: "Es obligatorio usar zapatos cerrados y pantalón largo.",
        alt: "Rana de ojos rojos sobre una hoja en la noche",
      },
      {
        id: "tour-privado",
        name: "Servicios Guiados Privados",
        summary:
          "Experiencias 100% personalizadas para los amantes de la naturaleza. Escoge entre Básico, Regular o Deluxe y disfruta de una hora más de recorrido.",
        facts: ["3 horas", "Solo tu grupo"],
        includes: [
          "Todo lo de la versión grupal",
          "Una hora más de recorrido",
          "Botella de agua de aluminio",
        ],
        alt: "Dos personas observando aves con binoculares en el bosque",
      },
    ],
  },
  en: {
    eyebrow: "Tours",
    title: "Choose how to explore Manuel Antonio",
    description:
      "Guided tours of Manuel Antonio National Park with I.C.T. certified guides, for groups or private parties.",
    includesLabel: "Includes",
    details: "View details",
    book: "Book this tour",
    message: "Hello, I would like information about the",
    items: [
      {
        id: "tour-basico",
        name: "Basic Group Tour",
        summary:
          "A guided walk along the park's main trails with a certified guide who will help you spot and learn about its extraordinary wildlife and plants.",
        facts: ["2 hours", "Up to 10 people per guide"],
        includes: [
          "Official I.C.T. certified guide",
          "Lockers",
          "Insurance policy",
          "Free time at the beach",
        ],
        note: "Park entrance is not included.",
        alt: "Three-toed sloth resting among the branches",
      },
      {
        id: "tour-regular",
        name: "Regular Group Tour",
        summary:
          "The guided walk through the park with entrance included, followed by fruit and drinks before you stay at the beach.",
        facts: ["2 hours", "Up to 10 people per guide"],
        includes: [
          "National Park entrance",
          "Fruit and drinks after the tour",
          "Lockers",
          "Insurance policy",
          "Free time at the beach",
        ],
        alt: "White-faced capuchin monkey sitting in a tree in Quepos",
      },
      {
        id: "tour-deluxe",
        name: "Deluxe Group Tour",
        summary:
          "Our most complete experience: entrance, fruit and drinks and one-way transportation, so all you have to do is enjoy the park.",
        facts: ["2 hours", "Up to 10 people per guide"],
        includes: [
          "National Park entrance",
          "Fruit and drinks after the tour",
          "One-way transportation",
          "Lockers",
          "Insurance policy",
        ],
        alt: "Aerial view of Manuel Antonio beach surrounded by forest",
      },
      {
        id: "tour-atardeceres",
        name: "Exclusive Sunset Tour",
        summary:
          "An exclusive tour to enjoy a beautiful sunset and observe the park's biodiversity at one of the most special moments of the day.",
        facts: ["Confirm duration", "November 1 to April 30"],
        includes: [
          "National Park entrance",
          "Bilingual guide",
          "Beach time",
          "Water bottle",
          "Lockers",
        ],
        alt: "Orange sunset over the central Pacific",
      },
      {
        id: "tour-nocturno",
        name: "Exclusive Night Tour",
        summary:
          "A night walk that immerses you in the darkness of the tropical rainforest to discover the sounds of nocturnal wildlife.",
        facts: ["2 hours", "Up to 6 people per guide", "November 1 to April 30"],
        includes: ["National Park entrance", "Water bottles", "Lockers", "Insurance policy"],
        note: "Closed-toe shoes and long pants are required.",
        alt: "Red-eyed tree frog on a leaf at night",
      },
      {
        id: "tour-privado",
        name: "Private Guided Services",
        summary:
          "Fully personalized experiences for nature lovers. Choose Basic, Regular or Deluxe and enjoy one extra hour on the trail.",
        facts: ["3 hours", "Just your group"],
        includes: [
          "Everything in the group version",
          "One extra hour on the trail",
          "Aluminum water bottle",
        ],
        alt: "Two people birdwatching with binoculars in the forest",
      },
    ],
  },
};

export const homePath = (locale: Locale) => (locale === "es" ? "/" : "/en/");

export const tourPath = (locale: Locale, id: TourId) => `${homePath(locale)}tours/${id}/`;

export const tourLinks = (locale: Locale) =>
  tours[locale].items.map((tour) => ({ label: tour.name, href: tourPath(locale, tour.id) }));
