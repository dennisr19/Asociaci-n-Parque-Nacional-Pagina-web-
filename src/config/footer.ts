import type { Locale } from "@/config/home";

export const footer = {
  es: {
    description:
      "Asociación de guías turísticos certificados del cantón de Quepos. Desde 2018 en el Parque Nacional Manuel Antonio.",
    navigation: "Navegación",
    links: [
      { label: "Inicio", href: "#inicio" },
      { label: "¿Quiénes somos?", href: "#quienes-somos" },
      { label: "Tours", href: "#tours" },
      { label: "Proyectos", href: "#proyectos" },
      { label: "Contacto", href: "#contacto" },
    ],
    tours: "Tours",
    projects: "Proyectos",
    reviews: "Reseñas",
    contact: "Contacto",
    location: "Quepos, Puntarenas, Costa Rica",
    rights: "Asociación de Guías Turísticos Certificados del Cantón de Quepos.",
  },
  en: {
    description:
      "Association of certified tour guides from the canton of Quepos. In Manuel Antonio National Park since 2018.",
    navigation: "Navigation",
    links: [
      { label: "Home", href: "#inicio" },
      { label: "Who we are", href: "#quienes-somos" },
      { label: "Tours", href: "#tours" },
      { label: "Projects", href: "#proyectos" },
      { label: "Contact", href: "#contacto" },
    ],
    tours: "Tours",
    projects: "Projects",
    reviews: "Reviews",
    contact: "Contact",
    location: "Quepos, Puntarenas, Costa Rica",
    rights: "Association of Certified Tour Guides of the Canton of Quepos.",
  },
} satisfies Record<Locale, unknown>;
