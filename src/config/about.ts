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
      "Desde 2018, nuestros guías certificados de Quepos comparten la naturaleza y la historia de Manuel Antonio.",
    whoLabel: "Quiénes somos",
    who: [
      "Acompañamos a los visitantes y cuidamos el parque mediante educación ambiental, investigación y voluntariado.",
    ],
    missionLabel: "Misión",
    mission: "Formar guías que ofrezcan recorridos seguros y de calidad.",
    visionLabel: "Visión",
    vision: "Impulsar un turismo responsable que conserve el patrimonio de Quepos.",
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
      "Since 2018, our certified guides from Quepos have shared Manuel Antonio’s nature and history.",
    whoLabel: "Who we are",
    who: [
      "We guide visitors and care for the park through environmental education, research and volunteering.",
    ],
    missionLabel: "Mission",
    mission: "Train guides to deliver safe, high-quality tours.",
    visionLabel: "Vision",
    vision: "Promote responsible tourism that protects Quepos’s heritage.",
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
