export type Locale = "es" | "en";
export const whatsapp = "https://wa.me/50686711813";
export const reviewLinks = [
  {
    label: "Google",
    href: "https://www.google.com/maps/search/?api=1&query=Manuel+Antonio+Official+Tour+Guides+Quepos",
  },
  {
    label: "Tripadvisor",
    href: "https://www.tripadvisor.com/Search?q=Manuel%20Antonio%20Official%20Tour%20Guides",
  },
];
export const home = {
  es: {
    home: "Inicio",
    tours: "Tours",
    reviews: "Reviews",
    projects: "Proyectos",
    contact: "Contacto",
    menu: "Abrir menú",
    close: "Cerrar",
    navigation: "Navegación",
    language: "Cambiar idioma",
    title: "Los mejores guías turísticos",
    place: "del Parque Nacional Manuel Antonio",
    description:
      "Descubre el Parque Nacional Manuel Antonio de la mano de quienes conocen, viven y aman esta joya del Pacífico central.",
    reserve: "Reserve ya",
    explore: "Explora nuestros servicios",
    since: "Desde 2018",
    local: "Guías locales",
    certified: "certificados por el I.C.T.",
    talk: "Contáctenos",
    skip: "Ir al contenido",
    programs: [
      "Educación ambiental",
      "Investigaciones",
      "Voluntariado",
      "Capacitaciones",
      "Manejo de residuos sólidos",
      "Responsabilidad social",
    ],
  },
  en: {
    home: "Home",
    tours: "Tours",
    reviews: "Reviews",
    projects: "Projects",
    contact: "Contact",
    menu: "Open menu",
    close: "Close",
    navigation: "Navigation",
    language: "Change language",
    title: "The best local tour guides",
    place: "in Manuel Antonio National Park",
    description:
      "Discover Manuel Antonio National Park with the people who know, live and love this jewel of Costa Rica’s central Pacific coast.",
    reserve: "Book your tour",
    explore: "Explore our experiences",
    since: "Since 2018",
    local: "Local guides",
    certified: "I.C.T. certified",
    talk: "Get in touch",
    skip: "Skip to content",
    programs: [
      "Environmental education",
      "Research",
      "Volunteering",
      "Training",
      "Solid waste management",
      "Social responsibility",
    ],
  },
} as const;
