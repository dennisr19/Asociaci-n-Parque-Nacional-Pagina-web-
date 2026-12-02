import { Checkbox } from "@/components/ui/checkbox";

interface Props {
  label: string;
  options: readonly string[];
  selected: readonly string[];
  error?: string;
  onToggle: (option: string, checked: boolean) => void;
}

export default function ContactExperiences({ label, options, selected, error, onToggle }: Props) {
  return (
    <fieldset aria-describedby={error ? "contact-experiences-error" : undefined}>
      <legend className="font-heading text-lg font-bold tracking-tight text-foreground">
        {label}
      </legend>
      <div className="mt-3 grid gap-2.5 sm:grid-cols-2">
        {options.map((option, index) => (
          <label
            key={option}
            htmlFor={`contact-experience-${index}`}
            className="flex min-h-12 cursor-pointer items-center gap-3 rounded-lg border border-input bg-card px-4 py-3 text-sm text-foreground transition-colors hover:border-primary/40 has-data-checked:border-primary has-data-checked:bg-primary/5"
          >
            <Checkbox
              id={`contact-experience-${index}`}
              checked={selected.includes(option)}
              onCheckedChange={(checked) => onToggle(option, checked)}
              className="size-5"
            />
            {option}
          </label>
        ))}
      </div>
      {error && (
        <p id="contact-experiences-error" role="alert" className="mt-3 text-sm text-destructive">
          {error}
        </p>
      )}
    </fieldset>
  );
}
