import type { ImageMetadata } from "astro";
import basic from "@/assets/tours/basic.jpg";
import deluxe from "@/assets/tours/deluxe.jpg";
import night from "@/assets/tours/night.jpg";
import privateTour from "@/assets/tours/private.jpg";
import regular from "@/assets/tours/regular.jpg";
import sunset from "@/assets/tours/sunset.jpg";

// Fotos de Pexels (licencia libre, sin atribución obligatoria).
export const tourImages: Record<string, ImageMetadata> = {
  "tour-basico": basic,
  "tour-regular": regular,
  "tour-deluxe": deluxe,
  "tour-atardeceres": sunset,
  "tour-nocturno": night,
  "tour-privado": privateTour,
};
