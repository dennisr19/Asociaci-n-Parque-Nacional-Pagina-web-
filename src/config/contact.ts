import type { Locale } from "@/config/home";

export type ContactField = {
  name: string;
  label: string;
  hint?: string;
  type: "text" | "email" | "tel" | "number" | "date" | "time";
  required?: boolean;
  autoComplete?: string;
};

type ContactCopy = {
  eyebrow: string;
  title: string;
  description: string;
  contactFields: readonly ContactField[];
  partyFields: readonly ContactField[];
  visitFields: readonly ContactField[];
  experiencesLabel: string;
  experiencesError: string;
  experiencesMessage: string;
  experiences: readonly string[];
  comments: string;
  submit: string;
  privacy: string;
  greeting: string;
};

export const contact: Record<Locale, ContactCopy> = {
  es: {
    eyebrow: "Contáctenos",
    title: "Diseña tu experiencia con nosotros",
    description:
      "Selecciona el servicio guiado que se ajuste a tus necesidades y envíanos tu información para dar seguimiento a tu reservación y garantizar tu experiencia en el maravilloso Parque Nacional Manuel Antonio.",
    contactFields: [
      {
        name: "firstName",
        label: "Nombre",
        type: "text",
        required: true,
        autoComplete: "given-name",
      },
      {
        name: "lastName",
        label: "Apellido",
        type: "text",
        required: true,
        autoComplete: "family-name",
      },
      {
        name: "email",
        label: "Correo electrónico",
        type: "email",
        required: true,
        autoComplete: "email",
      },
      { name: "phone", label: "Teléfono", type: "tel", required: true, autoComplete: "tel" },
    ],
    partyFields: [
      {
        name: "adults",
        label: "Adultos",
        hint: "A partir de 13 años",
        type: "number",
        required: true,
      },
      { name: "children", label: "Niños", hint: "De 3 a 12 años", type: "number" },
      { name: "infants", label: "Infantes", hint: "De 0 a 2 años", type: "number" },
    ],
    visitFields: [
      { name: "date", label: "Fecha", type: "date", required: true },
      { name: "hotel", label: "Hotel", type: "text" },
      { name: "time", label: "Hora", type: "time" },
    ],
    experiencesLabel: "Selecciona la experiencia que te gusta",
    experiencesError: "Selecciona al menos una experiencia.",
    experiencesMessage: "Experiencias",
    experiences: [
      "Tour Básico Grupal",
      "Tour Exclusivo de Atardeceres",
      "Tour Básico Privado",
      "Tour Regular Grupal",
      "Tour Exclusivo Nocturno",
      "Tour Regular Privado",
      "Tour Deluxe Grupal",
      "Tour Deluxe Privado",
    ],
    comments: "Comentarios",
    submit: "Enviar solicitud por WhatsApp",
    privacy: "Al enviar se abrirá WhatsApp con tu solicitud lista para que la revises y la envíes.",
    greeting: "Hola, quiero reservar una experiencia en el Parque Nacional Manuel Antonio.",
  },
  en: {
    eyebrow: "Contact us",
    title: "Design your experience with us",
    description:
      "Choose the guided service that fits your needs and send us your details so we can follow up on your booking and guarantee your experience in beautiful Manuel Antonio National Park.",
    contactFields: [
      {
        name: "firstName",
        label: "First name",
        type: "text",
        required: true,
        autoComplete: "given-name",
      },
      {
        name: "lastName",
        label: "Last name",
        type: "text",
        required: true,
        autoComplete: "family-name",
      },
      { name: "email", label: "Email", type: "email", required: true, autoComplete: "email" },
      { name: "phone", label: "Phone", type: "tel", required: true, autoComplete: "tel" },
    ],
    partyFields: [
      {
        name: "adults",
        label: "Adults",
        hint: "13 years and older",
        type: "number",
        required: true,
      },
      { name: "children", label: "Children", hint: "3 to 12 years", type: "number" },
      { name: "infants", label: "Infants", hint: "0 to 2 years", type: "number" },
    ],
    visitFields: [
      { name: "date", label: "Date", type: "date", required: true },
      { name: "hotel", label: "Hotel", type: "text" },
      { name: "time", label: "Time", type: "time" },
    ],
    experiencesLabel: "Choose the experience you like",
    experiencesError: "Choose at least one experience.",
    experiencesMessage: "Experiences",
    experiences: [
      "Basic Group Tour",
      "Exclusive Sunset Tour",
      "Basic Private Tour",
      "Regular Group Tour",
      "Exclusive Night Tour",
      "Regular Private Tour",
      "Deluxe Group Tour",
      "Deluxe Private Tour",
    ],
    comments: "Comments",
    submit: "Send request via WhatsApp",
    privacy: "Sending opens WhatsApp with your request ready for you to review and send.",
    greeting: "Hello, I would like to book an experience in Manuel Antonio National Park.",
  },
};
