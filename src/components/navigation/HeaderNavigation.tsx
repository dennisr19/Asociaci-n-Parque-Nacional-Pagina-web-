import { IconMenu2, IconPhone } from "@tabler/icons-react";
import { Button, buttonVariants } from "@/components/ui/button";
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { home, type Locale, reviewLinks, whatsapp } from "@/config/home";
import { tourLinks } from "@/config/tours";
import LanguageMenu from "./LanguageMenu";
import NavDropdown from "./NavDropdown";

export default function HeaderNavigation({ locale }: { locale: Locale }) {
  const copy = home[locale];
  const navigation = (
    <>
      <a
        className={buttonVariants({ variant: "ghost", className: "h-11 px-3" })}
        href={locale === "es" ? "/" : "/en/"}
        aria-current="page"
      >
        {copy.home}
      </a>
      <NavDropdown label={copy.tours} items={tourLinks(locale)} />
      <NavDropdown label={copy.reviews} items={reviewLinks} />
      <NavDropdown label={copy.projects} items={copy.programs.map((label) => ({ label }))} />
      <a
        className={buttonVariants({ variant: "ghost", className: "h-11 px-3" })}
        href={whatsapp}
        target="_blank"
        rel="noopener noreferrer"
      >
        {copy.contact}
      </a>
    </>
  );
  return (
    <div className="flex items-center gap-2 lg:gap-5">
      <nav aria-label={copy.navigation} className="hidden items-center xl:flex">
        {navigation}
      </nav>
      <div className="hidden h-5 w-px bg-border xl:block" />
      <LanguageMenu locale={locale} />
      <a
        href="tel:+50686711813"
        className={buttonVariants({
          variant: "ghost",
          className: "hidden h-11 gap-2 px-2 font-semibold lg:inline-flex",
        })}
      >
        <IconPhone className="size-5" aria-hidden="true" />
        8671-1813
      </a>
      <div className="xl:hidden">
        <Sheet>
          <SheetTrigger
            aria-label={copy.menu}
            render={<Button variant="ghost" size="icon" className="size-11" />}
          >
            <IconMenu2 className="size-6" aria-hidden="true" />
          </SheetTrigger>
          <SheetContent className="w-80 px-4 py-6" showCloseButton={true}>
            <SheetHeader className="px-3">
              <SheetTitle>{copy.navigation}</SheetTitle>
              <SheetDescription>Manuel Antonio Official Tour Guides</SheetDescription>
            </SheetHeader>
            <nav aria-label={copy.navigation} className="flex flex-col items-stretch gap-2">
              {navigation}
            </nav>
            <a href="tel:+50686711813" className={buttonVariants({ className: "mx-3 mt-6 h-12" })}>
              <IconPhone className="size-5" aria-hidden="true" />
              8671-1813
            </a>
          </SheetContent>
        </Sheet>
      </div>
    </div>
  );
}
