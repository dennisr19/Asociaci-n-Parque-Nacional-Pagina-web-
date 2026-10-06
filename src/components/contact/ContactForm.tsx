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
    <form method="post" onSubmit={submit} className="grid gap-8 rounded-2xl bg-card p-6 md:p-10">
      <div className="grid gap-5 sm:grid-cols-2">
        {copy.contactFields.map((field) => (
          <FormField key={field.name} field={field} />
        ))}
      </div>
      <div className="grid gap-5 sm:grid-cols-3">
        {copy.partyFields.map((field) => (
          <FormField key={field.name} field={field} />
        ))}
      </div>
      <div className="grid gap-5 sm:grid-cols-3">
        {copy.visitFields.map((field) => (
          <FormField key={field.name} field={field} />
        ))}
      </div>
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
      <div className="flex flex-col items-start gap-3 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-sm text-muted-foreground">{copy.privacy}</p>
        <button
          type="submit"
          className={buttonVariants({
            className: "h-14 shrink-0 gap-6 rounded-lg py-2.5 pr-2.5 pl-6 text-sm",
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
