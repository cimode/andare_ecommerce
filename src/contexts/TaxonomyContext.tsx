import { createContext, useContext, useMemo } from "react";
import type { ReactNode } from "react";
import type { Taxonomy, TaxonomyEntry } from "@/types/product";
import { useTaxonomy } from "@/hooks/useTaxonomy";

// Labels shown in the UI when the API hasn't hydrated yet.
// Each dimension is a list of { slug, label } pairs — mirrors the API response
// at https://r0xkxq09vi.execute-api.us-east-1.amazonaws.com/api/v1/taxonomy
const FALLBACK_TAXONOMY: Taxonomy = {
  genders: [
    { slug: "mujer", label: "Mujer" },
    { slug: "hombre", label: "Hombre" },
    { slug: "nino", label: "Niño" },
    { slug: "unisex", label: "Unisex" },
  ],
  categories: [
    { slug: "calzado", label: "Calzado" },
    { slug: "accesorio", label: "Accesorios" },
    { slug: "ropa", label: "Ropa" },
  ],
  tipos: [
    { slug: "tenis", label: "Tenis" },
    { slug: "sandalia", label: "Sandalia" },
    { slug: "bota", label: "Bota" },
    { slug: "zapato", label: "Zapato" },
    { slug: "mocasin", label: "Mocasín" },
    { slug: "plataforma", label: "Plataforma" },
    { slug: "zueco", label: "Zueco" },
    { slug: "escolar", label: "Escolar" },
    { slug: "industrial", label: "Industrial" },
  ],
  estilos: [
    { slug: "casual", label: "Casual" },
    { slug: "deportivo", label: "Deportivo" },
    { slug: "elegante", label: "Elegante" },
    { slug: "laboral", label: "Laboral" },
    { slug: "escolar", label: "Escolar" },
  ],
  usos: [
    { slug: "running", label: "Running" },
    { slug: "futbol", label: "Fútbol" },
    { slug: "padel", label: "Pádel" },
    { slug: "training", label: "Entrenamiento" },
    { slug: "walking", label: "Caminata" },
    { slug: "diario", label: "Uso Diario" },
    { slug: "proteccion", label: "Protección" },
    { slug: "trabajo", label: "Trabajo" },
    { slug: "otro", label: "Otro" },
  ],
};

export interface TaxonomyContextValue {
  data: Taxonomy;
  loading: boolean;
  error: Error | null;
  isFallback: boolean;
}

const TaxonomyContext = createContext<TaxonomyContextValue | null>(null);

export function TaxonomyProvider({ children }: { children: ReactNode }) {
  const { data, loading, error } = useTaxonomy();

  const value = useMemo<TaxonomyContextValue>(
    () => ({
      data: data ?? FALLBACK_TAXONOMY,
      loading,
      error,
      isFallback: data === null,
    }),
    [data, loading, error],
  );

  return (
    <TaxonomyContext.Provider value={value}>
      {children}
    </TaxonomyContext.Provider>
  );
}

// eslint-disable-next-line react-refresh/only-export-components
export function useTaxonomyData() {
  const ctx = useContext(TaxonomyContext);
  if (!ctx)
    throw new Error("useTaxonomyData must be used within TaxonomyProvider");
  return ctx;
}

// Normalize the API's { slug, label } entries to { value, label } pairs for
// UI iteration — keeps the rest of the codebase agnostic to the wire format.
// eslint-disable-next-line react-refresh/only-export-components
export function taxonomyToPairs(
  entries: TaxonomyEntry[],
): Array<{ value: string; label: string }> {
  return entries.map((entry) => ({
    value: entry.slug,
    label: entry.label ?? entry.slug,
  }));
}
