import { z } from "zod";

const siteSchema = z.object({
  name: z.string().min(1),
  description: z.string().min(1),
  language: z.literal("es"),
  typography: z.enum(["moderna", "editorial", "limpia"]),
});

export const site = siteSchema.parse({
  name: "Manuel Antonio Official Tour Guides",
  description: "Asociación de guías turísticos certificados del cantón de Quepos.",
  language: "es",
  typography: "moderna",
});
