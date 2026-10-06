import { IconArrowUpRight, IconChevronDown } from "@tabler/icons-react";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

type Item = { label: string; href?: string };
interface Props {
  label: string;
  items: readonly Item[];
  hero?: boolean;
}
export default function NavDropdown({ label, items, hero = false }: Props) {
  return (
    <DropdownMenu>
      <DropdownMenuTrigger
        render={
          <Button
            variant="ghost"
            className={
              hero
                ? "h-14 rounded-lg px-6 text-sm text-primary-foreground hover:bg-primary-foreground/10 hover:text-primary-foreground"
                : "h-11 px-3 text-sm font-medium"
            }
          />
        }
      >
        {label}
        <IconChevronDown className="size-4" aria-hidden="true" />
      </DropdownMenuTrigger>
      <DropdownMenuContent align="start" className="w-72 p-2">
        {items.map((item) =>
          item.href ? (
            <DropdownMenuItem
              key={item.label}
              className="min-h-11 px-3"
              render={
                <a
                  href={item.href}
                  target={item.href.startsWith("http") ? "_blank" : undefined}
                  rel={item.href.startsWith("http") ? "noopener noreferrer" : undefined}
                />
              }
            >
              {item.label}
              {item.href.startsWith("http") && (
                <IconArrowUpRight className="ml-auto size-4" aria-hidden="true" />
              )}
            </DropdownMenuItem>
          ) : (
            <p key={item.label} className="px-3 py-3 text-sm">
              {item.label}
            </p>
          ),
        )}
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
