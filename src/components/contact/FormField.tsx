import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import type { ContactField } from "@/config/contact";

export default function FormField({ field }: { field: ContactField }) {
  const id = `contact-${field.name}`;
  const isCount = field.type === "number";
  return (
    <div className="grid content-start gap-2">
      <Label htmlFor={id} className="text-sm font-medium text-foreground">
        {field.label}
        {field.hint && <span className="font-normal text-muted-foreground">({field.hint})</span>}
      </Label>
      <Input
        id={id}
        name={field.name}
        type={field.type}
        required={field.required}
        autoComplete={field.autoComplete}
        min={isCount ? (field.required ? 1 : 0) : undefined}
        inputMode={isCount ? "numeric" : undefined}
        defaultValue={isCount ? (field.required ? 1 : 0) : undefined}
        className="h-12 rounded-lg bg-card px-4 text-base md:text-base"
      />
    </div>
  );
}
