import type { contact } from "@/config/contact";

type Copy = (typeof contact)[keyof typeof contact];

export function buildContactMessage(copy: Copy, data: FormData, experiences: readonly string[]) {
  const fields = [...copy.contactFields, ...copy.partyFields, ...copy.visitFields];
  const lines = fields
    .map((field) => [field.label, String(data.get(field.name) ?? "").trim()] as const)
    .filter(([, value]) => value && value !== "0")
    .map(([label, value]) => `${label}: ${value}`);
  const comments = String(data.get("comments") ?? "").trim();
  return [
    copy.greeting,
    "",
    ...lines,
    `${copy.experiencesMessage}: ${experiences.join(", ")}`,
    ...(comments ? ["", `${copy.comments}: ${comments}`] : []),
  ].join("\n");
}
