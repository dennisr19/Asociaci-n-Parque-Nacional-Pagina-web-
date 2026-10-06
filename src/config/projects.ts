import type { Locale } from "@/config/home";

type Project = { id: string; name: string; description: string; alt: string };

type ProjectsCopy = {
  eyebrow: string;
  title: string;
  description: string;
  items: readonly Project[];
};

export const projects: Record<Locale, ProjectsCopy> = {
  es: {
    eyebrow: "Proyectos",
    title: "Crecer juntos, servir con excelencia y contribuir a la conservación",
    description:
      "Más allá de cada recorrido, desarrollamos seis programas que fortalecen a nuestros guías, a la comunidad de Quepos y al parque.",
    items: [
      {
        id: "educacion-ambiental",
        name: "Educación Ambiental",
        description:
          "Creamos conciencia sobre la importancia de proteger la riqueza natural, cultural e histórica que nos rodea.",
        alt: "Niños explorando la naturaleza con una lupa en el bosque",
      },
      {
        id: "investigaciones",
        name: "Investigaciones",
        description:
          "Apoyamos el estudio de la flora y fauna para conocer mejor la biodiversidad que compartimos en cada recorrido.",
        alt: "Investigador observando una hoja con lupa en el bosque",
      },
      {
        id: "voluntariado",
        name: "Voluntariado",
        description:
          "Impulsamos jornadas voluntarias que cuidan los espacios naturales y acercan a las personas a la conservación.",
        alt: "Voluntarios recogiendo basura en la orilla de una playa",
      },
      {
        id: "capacitaciones",
        name: "Capacitaciones",
        description:
          "Promovemos la capacitación continua de nuestros miembros para fortalecer la profesión y elevar los estándares del servicio.",
        alt: "Guía explicando la naturaleza a un grupo en el bosque",
      },
      {
        id: "manejo-de-residuos",
        name: "Manejo de Residuos Sólidos",
        description:
          "Fomentamos la separación y el reciclaje de residuos para mantener limpios el parque y sus alrededores.",
        alt: "Basureros de reciclaje junto a un sendero con vegetación",
      },
      {
        id: "responsabilidad-social",
        name: "Responsabilidad Social",
        description:
          "Contribuimos al desarrollo sostenible de nuestras comunidades para que el turismo beneficie a todos.",
        alt: "Personas de la comunidad sembrando un árbol juntas",
      },
    ],
  },
  en: {
    eyebrow: "Projects",
    title: "Growing together, serving with excellence and contributing to conservation",
    description:
      "Beyond every tour, we run six programs that strengthen our guides, the Quepos community and the park.",
    items: [
      {
        id: "educacion-ambiental",
        name: "Environmental Education",
        description:
          "We raise awareness about protecting the natural, cultural and historical richness that surrounds us.",
        alt: "Children exploring nature with a magnifying glass in the forest",
      },
      {
        id: "investigaciones",
        name: "Research",
        description:
          "We support the study of plants and wildlife to better understand the biodiversity we share on every tour.",
        alt: "Researcher examining a leaf with a magnifying glass in the forest",
      },
      {
        id: "voluntariado",
        name: "Volunteering",
        description:
          "We promote volunteer days that care for natural spaces and bring people closer to conservation.",
        alt: "Volunteers picking up trash along a beach",
      },
      {
        id: "capacitaciones",
        name: "Training",
        description:
          "We encourage continuous training for our members to strengthen the profession and raise service standards.",
        alt: "Guide explaining nature to a group in the forest",
      },
      {
        id: "manejo-de-residuos",
        name: "Solid Waste Management",
        description:
          "We encourage sorting and recycling waste to keep the park and its surroundings clean.",
        alt: "Recycling bins beside a green walkway",
      },
      {
        id: "responsabilidad-social",
        name: "Social Responsibility",
        description:
          "We contribute to the sustainable development of our communities so tourism benefits everyone.",
        alt: "Community members planting a tree together",
      },
    ],
  },
};

export const projectLinks = (locale: Locale) =>
  projects[locale].items.map((project) => ({ label: project.name, href: `#${project.id}` }));
