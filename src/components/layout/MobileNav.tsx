import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
} from "@/components/ui/sheet";
import { taxonomyToPairs, useTaxonomyData } from "@/contexts/TaxonomyContext";

const MAIN_NAV = [
  { label: "Mujer", path: "/mujer" },
  { label: "Hombre", path: "/hombre" },
  { label: "Niños", path: "/nino" },
  { label: "Uso", path: "/uso" },
];

interface MobileNavProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export function MobileNav({ open, onOpenChange }: MobileNavProps) {
  const { data } = useTaxonomyData();
  const usos = taxonomyToPairs(data.usos).slice(0, 6);

  const close = () => onOpenChange(false);

  return (
    <Sheet open={open} onOpenChange={onOpenChange}>
      <SheetContent
        side="right"
        className="w-full sm:max-w-md"
        aria-label="Menú principal"
      >
        <SheetHeader className="border-b border-border">
          <SheetTitle className="flex items-center gap-2.5 text-left">
            <span aria-hidden="true" className="size-2 rounded-sm bg-primary" />
            <span className="font-display text-xl font-bold tracking-tight">
              andare
            </span>
          </SheetTitle>
          <SheetDescription className="sr-only">
            Navegación principal del sitio Andare
          </SheetDescription>
        </SheetHeader>

        <nav className="flex-1 overflow-y-auto px-4 py-2">
          <ul>
            {MAIN_NAV.map((item) => (
              <li key={item.path}>
                <Link
                  to={item.path}
                  onClick={close}
                  className="group flex items-center justify-between border-b border-border py-4 font-display text-2xl font-semibold tracking-tight text-foreground transition-colors hover:text-primary"
                >
                  {item.label}
                  <ArrowRight className="h-5 w-5 text-muted-foreground transition-transform group-hover:translate-x-1 group-hover:text-primary" />
                </Link>
              </li>
            ))}
          </ul>

          <div className="mt-8">
            <div className="text-eyebrow mb-4">Por uso</div>
            <ul className="grid grid-cols-2 gap-2">
              {usos.map((item) => (
                <li key={item.value}>
                  <Link
                    to={`/uso/${item.value}`}
                    onClick={close}
                    className="block rounded-md bg-muted px-3 py-2.5 text-sm font-medium transition-colors hover:bg-muted/80"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </nav>
      </SheetContent>
    </Sheet>
  );
}
