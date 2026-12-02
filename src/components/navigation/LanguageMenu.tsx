import { IconCheck, IconChevronDown, IconWorld } from "@tabler/icons-react";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { home, type Locale } from "@/config/home";
import { homePath, type TourId, tourPath } from "@/config/tours";

export default function LanguageMenu({ locale, tourId }: { locale: Locale; tourId?: TourId }) {
  return (
    <DropdownMenu>
      <DropdownMenuTrigger
        aria-label={home[locale].language}
        render={<Button variant="ghost" className="h-11 gap-2 px-2" />}
      >
        <IconWorld className="size-5" aria-hidden="true" />
        <span>{locale.toUpperCase()}</span>
        <IconChevronDown className="size-3.5" aria-hidden="true" />
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end" className="w-40 p-2">
        {(
          [
            { id: "es", label: "Español" },
            { id: "en", label: "English" },
          ] as const
        ).map((language) => (
          <DropdownMenuItem
            key={language.id}
            className="min-h-11"
            render={
              <a
                href={tourId ? tourPath(language.id, tourId) : homePath(language.id)}
                hrefLang={language.id}
                lang={language.id}
                aria-current={locale === language.id ? "page" : undefined}
              />
            }
          >
            {language.label}
            {locale === language.id && <IconCheck className="ml-auto size-4" aria-hidden="true" />}
          </DropdownMenuItem>
        ))}
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
