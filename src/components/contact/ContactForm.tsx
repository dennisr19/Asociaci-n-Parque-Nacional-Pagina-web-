import { IconArrowRight } from "@tabler/icons-react";
import { type SubmitEvent, useState } from "react";
import { buttonVariants } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { contact } from "@/config/contact";
import { type Locale, whatsapp } from "@/config/home";
import { buildContactMessage } from "@/lib/contact-message";
import ContactExperiences from "./ContactExperiences";
import FormField from "./FormField";

export default function ContactForm({ locale }: { locale: Locale }) {
  const copy = contact[locale];
  const es = locale === "es";
  const [selected, setSelected] = useState<string[]>([]);
  const [showError, setShowError] = useState(false);

  function toggle(option: string, checked: boolean) {
    setSelected((current) =>
      checked ? [...current, option] : current.filter((item) => item !== option),
    );
    if (checked) setShowError(false);
  }

  function submit(event: SubmitEvent<HTMLFormElement>) {
    event.preventDefault();
    if (selected.length === 0) {
      setShowError(true);
      return;
    }
    const ordered = copy.experiences.filter((option) => selected.includes(option));
    const message = buildContactMessage(copy, new FormData(event.currentTarget), ordered);
    window.open(`${whatsapp}?text=${encodeURIComponent(message)}`, "_blank", "noopener,noreferrer");
  }

  return (
    <form
      method="post"
      onSubmit={submit}
      className="grid min-w-0 gap-7 rounded-3xl border border-primary/15 bg-card p-5 shadow-sm sm:p-8"
    >
      <fieldset className="min-w-0">
        <legend className="font-heading text-xl font-bold tracking-tight">
          {es ? "Tus datos de contacto" : "Your contact details"}
        </legend>
        <div className="mt-4 grid gap-4 sm:grid-cols-2">
          {copy.contactFields.map((field) => (
            <FormField key={field.name} field={field} />
          ))}
        </div>
      </fieldset>
      <fieldset className="min-w-0 rounded-2xl bg-muted p-4 sm:p-5">
        <legend className="rounded-full bg-secondary px-3 py-1 text-sm font-bold text-primary">
          {es ? "Tu visita al parque" : "Your park visit"}
        </legend>
        <div className="grid gap-4 sm:grid-cols-3">
          {[...copy.partyFields, ...copy.visitFields].map((field) => (
            <FormField key={field.name} field={field} />
          ))}
        </div>
      </fieldset>
      <ContactExperiences
        label={copy.experiencesLabel}
        options={copy.experiences}
        selected={selected}
        error={showError ? copy.experiencesError : undefined}
        onToggle={toggle}
      />
      <div className="grid gap-2">
        <Label htmlFor="contact-comments" className="text-sm font-medium text-foreground">
          {copy.comments}
        </Label>
        <Textarea
          id="contact-comments"
          name="comments"
          rows={5}
          className="min-h-32 rounded-lg bg-card px-4 py-3 text-base md:text-base"
        />
      </div>
      <div className="flex flex-wrap items-center justify-between gap-3 border-t border-border pt-5">
        <p className="text-sm text-muted-foreground">{copy.privacy}</p>
        <button
          type="submit"
          className={buttonVariants({
            className: "min-h-12 max-w-full gap-3 rounded-full px-4 text-sm whitespace-normal",
          })}
        >
          {copy.submit}
          <span className="flex size-9 items-center justify-center rounded-md bg-primary-foreground text-primary">
            <IconArrowRight className="size-5" aria-hidden="true" />
          </span>
        </button>
      </div>
    </form>
  );
}
