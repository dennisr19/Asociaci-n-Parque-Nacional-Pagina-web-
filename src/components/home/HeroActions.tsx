import { IconArrowRight } from "@tabler/icons-react";
import NavDropdown from "@/components/navigation/NavDropdown";
import { buttonVariants } from "@/components/ui/button";
import { home, type Locale, whatsapp } from "@/config/home";
import { tourLinks } from "@/config/tours";

export default function HeroActions({ locale }: { locale: Locale }) {
  const copy = home[locale];
  return (
    <div className="flex flex-col items-center justify-center gap-3 sm:flex-row sm:gap-5">
      <a
        href={whatsapp}
        target="_blank"
        rel="noopener noreferrer"
        className={buttonVariants({
          className:
            "h-14 gap-6 rounded-lg bg-background py-2.5 pr-2.5 pl-6 text-sm text-foreground hover:bg-background/90",
        })}
      >
        {copy.reserve}
        <span className="flex size-9 items-center justify-center rounded-md bg-primary text-primary-foreground">
          <IconArrowRight className="size-5" aria-hidden="true" />
        </span>
      </a>
      <NavDropdown label={copy.explore} hero items={tourLinks(locale)} />
    </div>
  );
}
