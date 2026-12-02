import type { Locale } from "@/config/home";
import type { TourId } from "@/config/tours";

type TourDetail = { experience: string; preparation: string };

export const tourDetails: Record<Locale, Record<TourId, TourDetail>> = {
  es: {
    "tour-basico": {
      experience:
        "Comienza en los senderos principales del parque. El guía hace pausas para buscar fauna entre el follaje y explicar cómo se relacionan los animales y las plantas del bosque. Después de la caminata guiada, puedes disfrutar de tiempo libre en la playa.",
      preparation:
        "Compra tu entrada al parque por separado y confirma con la asociación el punto de encuentro antes de la visita.",
    },
    "tour-regular": {
      experience:
        "Recorre los senderos en grupo y detente con tu guía a observar la fauna que esté activa ese día. Al terminar el recorrido, disfruta de frutas y bebidas y organiza el resto de tu visita con tiempo libre en la playa.",
      preparation:
        "Lleva calzado cómodo para los senderos y ropa de baño si quieres aprovechar el tiempo libre.",
    },
    "tour-deluxe": {
      experience:
        "La reserva combina el recorrido guiado por el parque con el traslado en un solo sentido. Durante la caminata puedes hacer pausas de observación con el guía. Las frutas y bebidas se sirven después del recorrido.",
      preparation:
        "Confirma la dirección y el punto del traslado al reservar. Organiza por tu cuenta el trayecto que no cubre el servicio.",
    },
    "tour-atardeceres": {
      experience:
        "Explora el bosque con luz de tarde y pasa tiempo en la playa. El recorrido combina interpretación de la naturaleza y la posibilidad de ver cómo cambia la luz sobre el Pacífico. El atardecer depende del clima.",
      preparation:
        "Consulta la hora de salida, el punto de encuentro y cuánto tiempo debes reservar para el recorrido.",
    },
    "tour-nocturno": {
      experience:
        "Avanza en un grupo pequeño y haz pausas para escuchar el bosque. El guía te ayuda a buscar fauna activa después de oscurecer, como insectos y anfibios. Los avistamientos varían según las condiciones de cada noche.",
      preparation:
        "Confirma la hora de salida y el punto de encuentro. Usa calzado cerrado con buen agarre y pantalón largo.",
    },
    "tour-privado": {
      experience:
        "Elige la modalidad Básica, Regular o Deluxe. Tu grupo dispone de una hora adicional con el guía para ajustar el ritmo y dedicar más tiempo a intereses como fotografía, aves o historia natural.",
      preparation:
        "Indica al reservar qué modalidad prefieres, cuántas personas vienen y qué les gustaría observar. La entrada y el traslado dependen de la modalidad seleccionada.",
    },
  },
  en: {
    "tour-basico": {
      experience:
        "Start on the park’s main trails, where your guide pauses to look for wildlife in the canopy and explain how plants and animals interact. After the guided walk, spend free time at the beach.",
      preparation:
        "Buy your park ticket separately and confirm the meeting point with the association before your visit.",
    },
    "tour-regular": {
      experience:
        "Follow the trails with your group, stopping with your guide to look for wildlife active that day. After the walk, enjoy fruit and drinks and spend the rest of your visit at the beach.",
      preparation:
        "Wear comfortable walking shoes and bring swimwear if you plan to use your beach time.",
    },
    "tour-deluxe": {
      experience:
        "The booking combines a guided walk in the park with transportation one way. Stop along the trail to observe wildlife with your guide. Fruit and drinks follow the walk.",
      preparation:
        "Confirm the direction and pickup or drop-off point when booking. Arrange the other leg of your journey separately.",
    },
    "tour-atardeceres": {
      experience:
        "Explore the forest in the afternoon light and spend time at the beach. Your guide interprets the natural surroundings as the light changes over the Pacific. Sunset visibility depends on the weather.",
      preparation: "Ask for the departure time, meeting point and how much time to set aside.",
    },
    "tour-nocturno": {
      experience:
        "Walk in a small group and pause to listen to the forest. Your guide helps you look for animals active after dark, such as insects and amphibians. Sightings vary with each night’s conditions.",
      preparation:
        "Confirm the departure time and meeting point. Wear closed-toe shoes with good grip and long pants.",
    },
    "tour-privado": {
      experience:
        "Choose Basic, Regular or Deluxe. Your group gets an extra hour with the guide to adjust the pace and spend longer on interests such as photography, birds or natural history.",
      preparation:
        "When booking, share your preferred option, group size and interests. Park admission and transport depend on the option you choose.",
    },
  },
};
