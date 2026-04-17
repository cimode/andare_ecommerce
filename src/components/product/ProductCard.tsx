import { Link } from "react-router-dom";
import { ImageOff } from "lucide-react";
import type { Product } from "@/types/product";
import { cn } from "@/lib/utils";

interface ProductCardProps {
  product: Product;
  className?: string;
}

export function ProductCard({ product, className }: ProductCardProps) {
  return (
    <Link
      to={`/producto/${product.id}`}
      className={cn("group flex flex-col gap-3", className)}
      aria-label={product.name}
    >
      <div className="relative aspect-[4/5] overflow-hidden rounded-md bg-muted">
        {product.image_url ? (
          <img
            src={product.image_url}
            alt={product.name}
            loading="lazy"
            decoding="async"
            className="absolute inset-0 h-full w-full object-cover transition-transform duration-500 ease-out group-hover:-translate-y-0.5"
          />
        ) : (
          <div className="absolute inset-0 flex items-center justify-center text-muted-foreground/60">
            <ImageOff className="h-8 w-8" strokeWidth={1.2} />
          </div>
        )}
      </div>

      <div className="flex flex-col gap-1 px-0.5">
        {product.brand && (
          <div className="text-eyebrow truncate">{product.brand}</div>
        )}
        <h3 className="line-clamp-2 text-sm font-medium leading-snug text-foreground">
          {product.name}
        </h3>
        {typeof product.price === "number" && product.price > 0 && (
          <div className="pt-1 text-sm font-semibold text-foreground">
            {formatPriceCOP(product.price)}
          </div>
        )}
      </div>
    </Link>
  );
}

function formatPriceCOP(value: number): string {
  return new Intl.NumberFormat("es-CO", {
    style: "currency",
    currency: "COP",
    maximumFractionDigits: 0,
  }).format(value);
}

export function ProductCardSkeleton() {
  return (
    <div className="flex flex-col gap-3">
      <div className="aspect-[4/5] animate-pulse rounded-md bg-muted" />
      <div className="space-y-2 px-0.5">
        <div className="h-3 w-1/3 animate-pulse rounded bg-muted" />
        <div className="h-4 w-3/4 animate-pulse rounded bg-muted" />
      </div>
    </div>
  );
}
