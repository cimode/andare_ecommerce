import { Link } from "react-router-dom";

const EXPLORE = [
  { label: "Mujer", to: "/mujer" },
  { label: "Hombre", to: "/hombre" },
  { label: "Niños", to: "/nino" },
  { label: "Uso", to: "/uso" },
  { label: "Buscar", to: "/buscar" },
];

const HELP = [
  { label: "Contáctanos", to: "#" },
  { label: "Envíos", to: "#" },
  { label: "Cambios y devoluciones", to: "#" },
  { label: "Preguntas frecuentes", to: "#" },
];

const COMPANY = [
  { label: "Sobre Andare", to: "#" },
  { label: "Tiendas físicas", to: "#" },
  { label: "Políticas de privacidad", to: "#" },
  { label: "Términos y condiciones", to: "#" },
];

const SOCIAL = [
  { label: "Instagram", href: "https://www.instagram.com/andare.com.co/" },
  { label: "Facebook", href: "https://www.facebook.com/andare.com.co/" },
  { label: "YouTube", href: "#" },
  { label: "WhatsApp", href: "https://wa.me/573108566103" },
];

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="mt-auto border-t border-border bg-card">
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-4">
          <div>
            <Link
              to="/"
              className="flex items-center gap-2.5"
              aria-label="Andare — Inicio"
            >
              <span
                aria-hidden="true"
                className="size-2 rounded-sm bg-primary"
              />
              <span className="font-display text-xl font-bold tracking-tight">
                andare
              </span>
            </Link>
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-muted-foreground">
              Zapatos cómodos y económicos hechos en Colombia. Calidad para
              toda la familia.
            </p>
            <ul className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-2">
              {SOCIAL.map(({ label, href }) => (
                <li key={label}>
                  <a
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
                  >
                    {label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <FooterColumn title="Explorar" items={EXPLORE} useRouter />
          <FooterColumn title="Ayuda" items={HELP} />
          <FooterColumn title="Compañía" items={COMPANY} />
        </div>

        <div className="mt-16 grid gap-6 border-t border-border pt-8 md:grid-cols-[1fr_auto] md:items-center">
          <div className="space-y-1 text-xs leading-relaxed text-muted-foreground">
            <p className="font-semibold text-foreground">
              Comercializadora Andare SAS
            </p>
            <p>
              Diagonal 15 # 45 - 198 Bodega 4, C. C. La Rosita — Bucaramanga,
              Colombia
            </p>
            <p>mercadeo@andare.com.co · +57 310 856 6103</p>
            <p className="pt-2">© {year} Andare. Todos los derechos reservados.</p>
          </div>
          <div className="flex flex-wrap items-center gap-4 text-[10px] font-semibold uppercase tracking-[0.2em] text-muted-foreground">
            <span>Wompi</span>
            <span aria-hidden="true">·</span>
            <span>Mercadopago</span>
            <span aria-hidden="true">·</span>
            <span>Visa</span>
            <span aria-hidden="true">·</span>
            <span>Mastercard</span>
          </div>
        </div>
      </div>
    </footer>
  );
}

interface FooterColumnProps {
  title: string;
  items: Array<{ label: string; to: string; href?: string }>;
  useRouter?: boolean;
}

function FooterColumn({ title, items, useRouter }: FooterColumnProps) {
  return (
    <div>
      <div className="text-eyebrow mb-4">{title}</div>
      <ul className="space-y-2.5">
        {items.map((item) => (
          <li key={item.label}>
            {useRouter ? (
              <Link
                to={item.to}
                className="text-sm text-muted-foreground transition-colors hover:text-foreground"
              >
                {item.label}
              </Link>
            ) : (
              <a
                href={item.to}
                className="text-sm text-muted-foreground transition-colors hover:text-foreground"
              >
                {item.label}
              </a>
            )}
          </li>
        ))}
      </ul>
    </div>
  );
}
