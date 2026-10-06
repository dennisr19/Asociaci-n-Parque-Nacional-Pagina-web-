import type { Locale } from "@/config/home";

type About = {
  eyebrow: string;
  title: string;
  description: string;
  whoLabel: string;
  who: readonly string[];
  missionLabel: string;
  mission: string;
  visionLabel: string;
  vision: string;
  valuesLabel: string;
  values: readonly string[];
  teamAlt: string;
};

export const about: Record<Locale, About> = {
  es: {
    eyebrow: "Nuestra asociación",
    title: "¿Quiénes somos?",
    description:
      "Guías turísticos certificados de Quepos que comparten la naturaleza, la cultura y la historia del Parque Nacional Manuel Antonio desde 2018.",
    whoLabel: "Quiénes somos",
    who: [
      "Somos un grupo de guías turísticos certificados de Quepos, unidos por nuestra pasión por la naturaleza, la cultura y la historia de nuestra región.",
      "Nuestro compromiso es brindar a cada visitante una experiencia profesional, segura, auténtica y de alta calidad, compartiendo nuestros conocimientos y el profundo vínculo que tenemos con este maravilloso territorio.",
      "Promovemos un turismo responsable que valore nuestras riquezas naturales, culturales e históricas, contribuyendo al desarrollo sostenible de nuestras comunidades. A través de proyectos de educación ambiental, investigaciones y voluntariados, buscamos crear conciencia sobre la importancia de proteger la riqueza que nos rodea.",
      "Al mismo tiempo, trabajamos por el crecimiento y la capacitación continua de nuestros miembros, fortaleciendo nuestra profesión y elevando los estándares del servicio turístico en la región.",
    ],
    missionLabel: "Misión",
    mission:
      "Integrar y fortalecer un grupo de guías de turismo profesionales y altamente capacitados, comprometidos con brindar experiencias turísticas de excelencia, calidad y seguridad en todo el territorio nacional.",
    visionLabel: "Visión",
    vision:
      "Ser una organización líder y referente en el sector turístico nacional e internacional, reconocida por la excelencia profesional de sus guías, la calidad de sus servicios y su firme compromiso con la educación, conservación y protección del patrimonio natural, cultural e histórico de nuestra región, trabajando por un turismo sostenible que beneficie y perdure para las futuras generaciones.",
    valuesLabel: "Valores",
    values: [
      "Responsabilidad",
      "Profesionalismo",
      "Perseverancia",
      "Compromiso",
      "Excelencia",
      "Liderazgo",
      "Integridad",
      "Resiliencia",
      "Respeto",
      "Unión",
    ],
    teamAlt: "Grupo de guías turísticos certificados de la asociación reunidos",
  },
  en: {
    eyebrow: "Our association",
    title: "Who we are",
    description:
      "Certified tour guides from Quepos sharing the nature, culture and history of Manuel Antonio National Park since 2018.",
    whoLabel: "Who we are",
    who: [
      "We are a group of certified tour guides from Quepos, united by our passion for the nature, culture and history of our region.",
      "Our commitment is to give every visitor a professional, safe, authentic and high-quality experience, sharing our knowledge and the deep bond we have with this wonderful place.",
      "We promote responsible tourism that values our natural, cultural and historical heritage and contributes to the sustainable development of our communities. Through environmental education, research and volunteer projects, we raise awareness about protecting the richness that surrounds us.",
      "At the same time, we work for the growth and continuous training of our members, strengthening our profession and raising the standards of tourism services in the region.",
    ],
    missionLabel: "Mission",
    mission:
      "To bring together and strengthen a group of professional, highly trained tour guides committed to delivering excellent, high-quality and safe tourism experiences throughout Costa Rica.",
    visionLabel: "Vision",
    vision:
      "To be a leading organization in national and international tourism, recognized for the professional excellence of its guides, the quality of its services and its firm commitment to education, conservation and the protection of our region's natural, cultural and historical heritage, working for sustainable tourism that benefits and endures for future generations.",
    valuesLabel: "Values",
    values: [
      "Responsibility",
      "Professionalism",
      "Perseverance",
      "Commitment",
      "Excellence",
      "Leadership",
      "Integrity",
      "Resilience",
      "Respect",
      "Unity",
    ],
    teamAlt: "The association's certified tour guides gathered together",
  },
};
