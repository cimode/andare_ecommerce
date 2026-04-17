import { apiFetch, type QueryParams } from "./client";
import type {
  PaginatedResponse,
  Product,
  ProductDetail,
  ProductListParams,
  ProductSearchParams,
  ProductSearchResult,
  Taxonomy,
} from "@/types/product";

export function listProducts(params: ProductListParams = {}) {
  return apiFetch<PaginatedResponse<Product>>(
    "/api/v1/products",
    params as unknown as QueryParams,
  );
}

export function searchProducts(params: ProductSearchParams) {
  return apiFetch<ProductSearchResult[]>(
    "/api/v1/products/search",
    params as unknown as QueryParams,
  );
}

export function getProduct(productId: number) {
  return apiFetch<ProductDetail>(`/api/v1/products/${productId}`);
}

export function getTaxonomy() {
  return apiFetch<Taxonomy>("/api/v1/taxonomy");
}
