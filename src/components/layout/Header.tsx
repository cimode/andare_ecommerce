import { Link, useLocation } from "react-router-dom";
import { Menu, Moon, Sun } from "lucide-react";
import { useState } from "react";
import {
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuItem,
  NavigationMenuList,
  NavigationMenuTrigger,
} from "@/components/ui/navigation-menu";
import { CategoryMenu, UseMenu } from "@/components/layout/MegaMenu";
import { MobileNav } from "@/components/layout/MobileNav";
import { useTheme } from "@/contexts/ThemeContext";
import { useScrolled } from "@/hooks/useScrolled";
import { cn } from "@/lib/utils";

const NAV_ITEMS: Array<{
  label: string;
  path: string;
  render: () => React.ReactNode;
}> = [
  { label: "Mujer", path: "/mujer", render: () => <CategoryMenu gender="mujer" /> },
  { label: "Hombre", path: "/hombre", render: () => <CategoryMenu gender="hombre" /> },
  { label: "Niños", path: "/nino", render: () => <CategoryMenu gender="nino" /> },
  { label: "Uso", path: "/uso", render: () => <UseMenu /> },
];

export default function Header() {
  const scrolled = useScrolled(8);
  const { pathname } = useLocation();
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header
      className={cn(
        "sticky top-0 z-40 w-full transition-all duration-200",
        scrolled
          ? "border-b border-border bg-background/80 backdrop-blur supports-[backdrop-filter]:bg-background/70"
          : "border-b border-transparent bg-background",
      )}
    >
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:h-[72px] lg:px-8">
        <Link
          to="/"
          className="group flex items-center gap-2.5"
          aria-label="Andare — Inicio"
        >
          <span
            aria-hidden="true"
            className="size-2 rounded-sm bg-primary transition-transform group-hover:scale-125"
          />
          <span className="font-display text-xl font-bold tracking-tight text-foreground">
            andare
          </span>
        </Link>

        <NavigationMenu
          viewport
          delayDuration={120}
          skipDelayDuration={200}
          className="hidden lg:flex"
        >
          <NavigationMenuList className="gap-2">
            {NAV_ITEMS.map((item) => {
              const isActive = pathname.startsWith(item.path);
              return (
                <NavigationMenuItem key={item.path}>
                  <NavigationMenuTrigger
                    showChevron={false}
                    className={cn(
                      "relative h-9 bg-transparent px-3 text-sm font-medium hover:bg-transparent focus:bg-transparent data-[state=open]:bg-transparent",
                      "after:absolute after:inset-x-3 after:-bottom-[1px] after:h-[2px] after:origin-left after:scale-x-0 after:bg-primary after:transition-transform after:duration-200",
                      "hover:after:scale-x-100 data-[state=open]:after:scale-x-100",
                      isActive && "after:scale-x-100",
                    )}
                  >
                    {item.label}
                  </NavigationMenuTrigger>
                  <NavigationMenuContent>{item.render()}</NavigationMenuContent>
                </NavigationMenuItem>
              );
            })}
          </NavigationMenuList>
        </NavigationMenu>

        <div className="flex items-center gap-1">
          <ThemeToggleButton />
          <button
            type="button"
            onClick={() => setMobileOpen(true)}
            aria-label="Abrir menú"
            className="inline-flex size-9 items-center justify-center rounded-md text-foreground transition-colors hover:bg-muted focus-visible:ring-2 focus-visible:ring-ring lg:hidden"
          >
            <Menu className="h-5 w-5" />
          </button>
        </div>
      </div>

      <MobileNav open={mobileOpen} onOpenChange={setMobileOpen} />
    </header>
  );
}

function ThemeToggleButton() {
  const { theme, toggleTheme } = useTheme();
  return (
    <button
      type="button"
      onClick={toggleTheme}
      aria-label={
        theme === "dark" ? "Cambiar a modo claro" : "Cambiar a modo oscuro"
      }
      className="inline-flex size-9 items-center justify-center rounded-md text-foreground transition-colors hover:bg-muted focus-visible:ring-2 focus-visible:ring-ring"
    >
      {theme === "dark" ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
    </button>
  );
}
