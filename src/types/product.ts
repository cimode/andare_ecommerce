// Types mirror the Andare API schema (OpenAPI 3.1.0)
// See: https://r0xkxq09vi.execute-api.us-east-1.amazonaws.com/redoc

export type Gender = "hombre" | "mujer" | "nino" | "unisex";
export type Category = "calzado" | "accesorio" | "ropa";

export interface Product {
  id: number;
  external_id: string;
  name: string;
  brand: string | null;
  gender: string;
  category: string;
  tipo: string;
  estilo: string;
  uso: string;
  color: string | null;
  material: string | null;
  price: number | null;
  image_url: string | null;
  description: string | null;
}

export interface ProductDetail extends Product {
  code: string | null;
  reference: string | null;
  image_urls: string[];
  sizes: Record<string, number>;
  classification_confidence: number | null;
  gender_label: string;
  category_label: string;
  tipo_label: string;
  estilo_label: string;
  uso_label: string;
}

export interface ProductSearchResult extends Product {
  similarity_score: number;
}

export interface PaginatedResponse<T> {
  data: T[];
  total: number;
  page: number;
  page_size: number;
}

export interface TaxonomyEntry {
  slug: string;
  label: string;
  [extra: string]: string;
}

export interface Taxonomy {
  genders: TaxonomyEntry[];
  categories: TaxonomyEntry[];
  tipos: TaxonomyEntry[];
  estilos: TaxonomyEntry[];
  usos: TaxonomyEntry[];
}

export type ProductListParams = {
  page?: number;
  page_size?: number;
  gender?: string;
  category?: string;
  tipo?: string;
  estilo?: string;
  brand?: string;
};

export type ProductSearchParams = {
  q: string;
  limit?: number;
  gender?: string;
  category?: string;
};
