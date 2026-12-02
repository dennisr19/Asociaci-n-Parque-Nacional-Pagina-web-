import type { Locale } from "@/config/home";
import type { TourId } from "@/config/tours";

// SINAC Parque Nacional Manuel Antonio: hours for the concession's guided services.
const schedules = {
  es: {
    daytime: "Servicio guiado de miércoles a lunes, de 7:00 a. m. a 2:00 p. m.",
    "tour-atardeceres": "Salida de temporada a las 3:30 p. m., sábados, domingos y lunes.",
    "tour-nocturno": "Salida de temporada a las 5:30 p. m., miércoles, jueves y viernes.",
  },
  en: {
    daytime: "Guided service runs Wednesday through Monday, 7:00 a.m. to 2:00 p.m.",
    "tour-atardeceres": "Seasonal departure at 3:30 p.m. on Saturday, Sunday and Monday.",
    "tour-nocturno": "Seasonal departure at 5:30 p.m. on Wednesday, Thursday and Friday.",
  },
};

export function tourSchedule(locale: Locale, id: TourId) {
  const copy = schedules[locale];
  return id === "tour-atardeceres" || id === "tour-nocturno" ? copy[id] : copy.daytime;
}
