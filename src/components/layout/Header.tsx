import { Link } from "react-router-dom";
import { Moon, Sun } from "lucide-react";
import { useTheme } from "@/contexts/ThemeContext";

export default function Header() {
  const { theme, toggleTheme } = useTheme();

  return (
    <header className="sticky top-0 z-40 w-full border-b border-[var(--color-border)] bg-[var(--color-background)]/80 backdrop-blur supports-[backdrop-filter]:bg-[var(--color-background)]/60">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <Link
          to="/"
          className="font-[var(--font-display)] text-xl font-bold tracking-tight"
        >
          andare
        </Link>

        <nav className="hidden items-center gap-6 text-sm font-medium md:flex">
          <Link to="/mujer" className="hover:text-[var(--color-primary)]">Mujer</Link>
          <Link to="/hombre" className="hover:text-[var(--color-primary)]">Hombre</Link>
          <Link to="/nino" className="hover:text-[var(--color-primary)]">Niños</Link>
          <Link to="/uso" className="hover:text-[var(--color-primary)]">Uso</Link>
        </nav>

        <button
          type="button"
          onClick={toggleTheme}
          aria-label={theme === "dark" ? "Cambiar a modo claro" : "Cambiar a modo oscuro"}
          className="inline-flex h-9 w-9 items-center justify-center rounded-md border border-[var(--color-border)] bg-[var(--color-secondary)] text-[var(--color-secondary-foreground)] transition-colors hover:bg-[var(--color-muted)]"
        >
          {theme === "dark" ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
        </button>
      </div>
    </header>
  );
}
