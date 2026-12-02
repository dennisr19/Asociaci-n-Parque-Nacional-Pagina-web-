import { IconPhone } from "@tabler/icons-react";
import { buttonVariants } from "@/components/ui/button";
import { home, type Locale, reviewLinks } from "@/config/home";
import { homePath, type TourId } from "@/config/tours";
import LanguageMenu from "./LanguageMenu";
import NavDropdown from "./NavDropdown";

export default function HeaderNavigation({ locale, tourId }: { locale: Locale; tourId?: TourId }) {
  const copy = home[locale];
  const index = homePath(locale);
  const link = buttonVariants({
    variant: "ghost",
    className:
      "relative h-11 rounded-full px-2 aria-[current]:bg-secondary aria-[current]:font-semibold sm:px-3",
  });

  return (
    <>
      <nav
        aria-label={copy.navigation}
        className="order-last flex w-full flex-wrap items-center justify-between gap-0.5 border-t border-border pt-1 sm:w-auto sm:justify-start sm:gap-1 lg:order-none lg:border-0 lg:pt-0"
      >
        <a className={link} href={index} aria-current={tourId ? undefined : "page"}>
          {copy.home}
        </a>
        <a className={link} href={`${index}#tours`} aria-current={tourId ? "location" : undefined}>
          {copy.tours}
        </a>
        <NavDropdown label={copy.reviews} items={reviewLinks} />
        <a className={link} href={`${index}#proyectos`}>
          {copy.projects}
        </a>
        <a
          className={buttonVariants({
            className: "hidden h-10 rounded-full px-3 min-[380px]:inline-flex lg:ml-2 lg:px-4",
          })}
          href={`${index}#contacto`}
        >
          {copy.contact}
        </a>
      </nav>
      <div className="flex items-center gap-2">
        <LanguageMenu locale={locale} tourId={tourId} />
        <a
          href="tel:+50686711813"
          className={buttonVariants({
            variant: "ghost",
            className: "hidden h-11 gap-2 px-2 font-semibold xl:inline-flex",
          })}
        >
          <IconPhone className="size-5" aria-hidden="true" />
          8671-1813
        </a>
      </div>
    </>
  );
}
