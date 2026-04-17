export default function Footer() {
  return (
    <footer className="mt-auto border-t border-[var(--color-border)] bg-[var(--color-card)]">
      <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
        <div className="flex flex-col items-center gap-2 text-center text-sm text-[var(--color-muted-foreground)]">
          <p className="font-[var(--font-display)] text-base font-semibold text-[var(--color-foreground)]">
            Comercializadora Andare SAS
          </p>
          <p>Diagonal 15 # 45 - 198 Bodega 4, Bucaramanga, Colombia</p>
          <p>mercadeo@andare.com.co · +57 310 856 6103</p>
          <p className="mt-4">© {new Date().getFullYear()} Andare. Rediseñado por Claude Code.</p>
        </div>
      </div>
    </footer>
  );
}
