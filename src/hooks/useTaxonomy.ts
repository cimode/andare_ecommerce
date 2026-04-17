import { useEffect, useState } from "react";
import type { Taxonomy } from "@/types/product";
import { getTaxonomy } from "@/api/products";

export interface TaxonomyState {
  data: Taxonomy | null;
  loading: boolean;
  error: Error | null;
}

let cachedPromise: Promise<Taxonomy> | null = null;

function loadTaxonomy(): Promise<Taxonomy> {
  if (!cachedPromise) {
    cachedPromise = getTaxonomy().catch((error) => {
      cachedPromise = null;
      throw error;
    });
  }
  return cachedPromise;
}

export function useTaxonomy(): TaxonomyState {
  const [state, setState] = useState<TaxonomyState>({
    data: null,
    loading: true,
    error: null,
  });

  useEffect(() => {
    let cancelled = false;
    loadTaxonomy()
      .then((data) => {
        if (!cancelled) setState({ data, loading: false, error: null });
      })
      .catch((error) => {
        if (!cancelled)
          setState({ data: null, loading: false, error: error as Error });
      });
    return () => {
      cancelled = true;
    };
  }, []);

  return state;
}
