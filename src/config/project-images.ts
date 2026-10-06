import type { ImageMetadata } from "astro";
import education from "@/assets/projects/education.jpg";
import research from "@/assets/projects/research.jpg";
import social from "@/assets/projects/social.jpg";
import training from "@/assets/projects/training.jpg";
import volunteering from "@/assets/projects/volunteering.jpg";
import waste from "@/assets/projects/waste.jpg";

// Fotos de Pexels (licencia libre, sin atribución obligatoria).
export const projectImages: Record<string, ImageMetadata> = {
  "educacion-ambiental": education,
  investigaciones: research,
  voluntariado: volunteering,
  capacitaciones: training,
  "manejo-de-residuos": waste,
  "responsabilidad-social": social,
};
