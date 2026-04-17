import { Link } from "react-router-dom";

export default function HomePage() {
  return (
    <div className="flex min-h-[calc(100svh-4rem)] flex-col items-center justify-center px-6 py-16 text-center">
      <span className="mb-4 inline-flex items-center rounded-full border border-[var(--color-border)] bg-[var(--color-muted)] px-3 py-1 text-xs font-medium text-[var(--color-muted-foreground)]">
        Redesign en progreso
      </span>

      <h1 className="font-[var(--font-display)] text-4xl font-semibold tracking-tight sm:text-6xl">
        Andare <span className="text-[var(--color-primary)]">Ecommerce</span>
      </h1>

      <p className="mt-4 max-w-xl text-balance text-[var(--color-muted-foreground)] sm:text-lg">
        Calzado y accesorios para toda la familia. Una experiencia de compra
        moderna, rápida y con búsqueda inteligente.
      </p>

      <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
        <Link
          to="/mujer"
          className="inline-flex items-center justify-center rounded-md bg-[var(--color-primary)] px-5 py-2.5 text-sm font-medium text-[var(--color-primary-foreground)] transition-colors hover:opacity-90"
        >
          Explorar Mujer
        </Link>
        <Link
          to="/hombre"
          className="inline-flex items-center justify-center rounded-md border border-[var(--color-border)] bg-[var(--color-secondary)] px-5 py-2.5 text-sm font-medium text-[var(--color-secondary-foreground)] transition-colors hover:bg-[var(--color-muted)]"
        >
          Explorar Hombre
        </Link>
      </div>

      <div className="mt-16 grid w-full max-w-4xl grid-cols-2 gap-4 text-left sm:grid-cols-4">
        {[
          { label: "Productos", value: "375+" },
          { label: "Categorías", value: "5" },
          { label: "Búsqueda", value: "Semántica" },
          { label: "Envíos", value: "Colombia" },
        ].map((stat) => (
          <div
            key={stat.label}
            className="rounded-lg border border-[var(--color-border)] bg-[var(--color-card)] p-4"
          >
            <div className="text-2xl font-semibold">{stat.value}</div>
            <div className="text-sm text-[var(--color-muted-foreground)]">
              {stat.label}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
