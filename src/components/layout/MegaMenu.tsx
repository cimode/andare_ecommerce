import { Link } from "react-router-dom";
import {
  ArrowRight,
  Briefcase,
  Dumbbell,
  Flame,
  Footprints,
  HardHat,
  PlayCircle,
  Shield,
  Shirt,
  Target,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { taxonomyToPairs, useTaxonomyData } from "@/contexts/TaxonomyContext";
import { cn } from "@/lib/utils";

type Gender = "mujer" | "hombre" | "nino";

// The API's `tipos` dimension spans all 3 categories (calzado, accesorio,
// ropa). The mega-menu is focused on shoe browsing, so we intentionally
// restrict Tipos to shoe subtypes. Accessories/clothing remain reachable via
// the Categorías column.
const SHOE_TIPOS: Record<Gender, string[]> = {
  mujer: ["tenis", "sandalia", "bota", "zapato", "mocasin", "plataforma", "zueco"],
  hombre: ["tenis", "sandalia", "bota", "zapato", "mocasin", "industrial"],
  nino: ["tenis", "sandalia", "bota", "zapato", "escolar"],
};

const GENDER_ESTILO_FILTER: Record<Gender, (value: string) => boolean> = {
  mujer: (v) => v !== "escolar",
  hombre: (v) => v !== "escolar",
  nino: () => true,
};

const GENDER_LABEL: Record<Gender, string> = {
  mujer: "Mujer",
  hombre: "Hombre",
  nino: "Niños",
};

interface CategoryMenuProps {
  gender: Gender;
  onNavigate?: () => void;
}

export function CategoryMenu({ gender, onNavigate }: CategoryMenuProps) {
  const { data } = useTaxonomyData();

  const categories = taxonomyToPairs(data.categories);
  const allowedTipos = new Set(SHOE_TIPOS[gender]);
  const tipos = taxonomyToPairs(data.tipos).filter((t) =>
    allowedTipos.has(t.value),
  );
  const estilos = taxonomyToPairs(data.estilos).filter((e) =>
    GENDER_ESTILO_FILTER[gender](e.value),
  );

  const basePath = gender === "nino" ? "nino" : gender;

  return (
    <div className="w-[720px] max-w-[90vw] p-10">
      <div className="grid grid-cols-3 gap-10">
        <MegaColumn
          eyebrow="Categorías"
          items={categories}
          hrefFor={(v) => `/${basePath}?category=${v}`}
          onNavigate={onNavigate}
        />
        <MegaColumn
          eyebrow="Tipos"
          items={tipos}
          hrefFor={(v) => `/${basePath}?tipo=${v}`}
          onNavigate={onNavigate}
        />
        <MegaColumn
          eyebrow="Estilos"
          items={estilos}
          hrefFor={(v) => `/${basePath}?estilo=${v}`}
          onNavigate={onNavigate}
        />
      </div>
      <div className="mt-10 flex items-center justify-end border-t border-border pt-6">
        <Link
          to={`/${basePath}`}
          onClick={onNavigate}
          className="group inline-flex items-center gap-2 text-sm font-semibold text-primary transition-opacity hover:opacity-80"
        >
          Ver todo {GENDER_LABEL[gender]}
          <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
        </Link>
      </div>
    </div>
  );
}

interface MegaColumnProps {
  eyebrow: string;
  items: Array<{ value: string; label: string }>;
  hrefFor: (value: string) => string;
  onNavigate?: () => void;
}

function MegaColumn({ eyebrow, items, hrefFor, onNavigate }: MegaColumnProps) {
  return (
    <div>
      <div className="text-eyebrow mb-4">{eyebrow}</div>
      <ul className="space-y-2.5">
        {items.map((item) => (
          <li key={item.value}>
            <Link
              to={hrefFor(item.value)}
              onClick={onNavigate}
              className="text-sm font-medium text-foreground transition-colors hover:text-primary"
            >
              {item.label}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}

// --- Use-case menu ---------------------------------------------------------

const USE_ICONS: Record<string, LucideIcon> = {
  running: PlayCircle,
  futbol: Flame,
  padel: Target,
  training: Dumbbell,
  walking: Footprints,
  diario: Shirt,
  trabajo: Briefcase,
  proteccion: Shield,
  otro: HardHat,
};

interface UseMenuProps {
  onNavigate?: () => void;
  variant?: "menu" | "page";
}

export function UseMenu({ onNavigate, variant = "menu" }: UseMenuProps) {
  const { data } = useTaxonomyData();
  const usos = taxonomyToPairs(data.usos);

  return (
    <div
      className={cn(
        variant === "menu" ? "w-[720px] max-w-[90vw] p-10" : "w-full",
      )}
    >
      <div className="grid grid-cols-3 gap-4">
        {usos.map((item) => {
          const Icon = USE_ICONS[item.value] ?? HardHat;
          return (
            <Link
              key={item.value}
              to={`/uso/${item.value}`}
              onClick={onNavigate}
              className="group flex flex-col gap-3 rounded-md border border-transparent bg-muted/60 p-5 transition-colors hover:border-primary/40 hover:bg-muted"
            >
              <Icon
                className="h-6 w-6 text-foreground transition-colors group-hover:text-primary"
                strokeWidth={1.5}
              />
              <div>
                <div className="text-sm font-semibold">{item.label}</div>
                <div className="text-xs text-muted-foreground">
                  Zapatos para {item.label.toLowerCase()}
                </div>
              </div>
            </Link>
          );
        })}
      </div>
      {variant === "menu" && (
        <div className="mt-10 flex items-center justify-end border-t border-border pt-6">
          <Link
            to="/uso"
            onClick={onNavigate}
            className="group inline-flex items-center gap-2 text-sm font-semibold text-primary transition-opacity hover:opacity-80"
          >
            Ver todos los usos
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
          </Link>
        </div>
      )}
    </div>
  );
}
