import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { ArrowRight, ImageOff } from "lucide-react";
import { listProducts } from "@/api/products";
import type { Product } from "@/types/product";
import { ProductCard, ProductCardSkeleton } from "@/components/product/ProductCard";
import { UseMenu } from "@/components/layout/MegaMenu";
import { cn } from "@/lib/utils";

export default function HomePage() {
  return (
    <>
      <Hero />
      <Featured />
      <UseCases />
    </>
  );
}

// --- Hero ------------------------------------------------------------------

function Hero() {
  const [heroProduct, setHeroProduct] = useState<Product | null>(null);

  useEffect(() => {
    let cancelled = false;
    listProducts({ page: 1, page_size: 12, gender: "mujer", category: "calzado" })
      .then((res) => {
        if (cancelled) return;
        // Prefer the first product that actually has an image URL.
        const pick = res.data.find((p) => p.image_url) ?? res.data[0] ?? null;
        setHeroProduct(pick);
      })
      .catch(() => {
        if (!cancelled) setHeroProduct(null);
      });
    return () => {
      cancelled = true;
    };
  }, []);

  return (
    <section className="relative overflow-hidden">
      <div className="mx-auto grid max-w-7xl gap-8 px-4 py-20 sm:px-6 md:grid-cols-12 md:gap-12 md:py-28 lg:px-8">
        <div className="flex flex-col justify-center md:col-span-7">
          <div className="text-eyebrow">Hecho en Colombia</div>
          <h1 className="text-hero mt-4 max-w-[14ch] text-balance text-foreground">
            Calzado cómodo para toda la familia.
          </h1>
          <p className="text-subhead mt-6 max-w-md text-muted-foreground">
            Un catálogo curado de zapatos, sandalias y botas — clasificados por
            uso, estilo y ocasión.
          </p>
          <div className="mt-10">
            <Link
              to="/mujer"
              className="group inline-flex items-center gap-2 rounded-md border border-foreground px-6 py-3.5 text-sm font-semibold text-foreground transition-colors hover:bg-foreground hover:text-background"
            >
              Explorar catálogo
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
            </Link>
          </div>
        </div>

        <div className="relative md:col-span-5">
          <HeroImage product={heroProduct} />
        </div>
      </div>
    </section>
  );
}

function HeroImage({ product }: { product: Product | null }) {
  return (
    <div className="relative mx-auto aspect-[4/5] w-full max-w-md -rotate-3 overflow-hidden rounded-md bg-muted shadow-xl shadow-black/10 md:rotate-3">
      {product?.image_url ? (
        <img
          src={product.image_url}
          alt={product.name}
          className="absolute inset-0 h-full w-full object-cover"
        />
      ) : (
        <div className="absolute inset-0 flex items-center justify-center text-muted-foreground/50">
          <ImageOff className="h-12 w-12" strokeWidth={1} />
        </div>
      )}
    </div>
  );
}

// --- Featured --------------------------------------------------------------

function Featured() {
  const [products, setProducts] = useState<Product[] | null>(null);

  useEffect(() => {
    let cancelled = false;
    listProducts({ page: 1, page_size: 8 })
      .then((res) => {
        if (!cancelled) setProducts(res.data);
      })
      .catch(() => {
        if (!cancelled) setProducts([]);
      });
    return () => {
      cancelled = true;
    };
  }, []);

  return (
    <section className="py-20 md:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-10 flex items-end justify-between gap-6">
          <div>
            <div className="text-eyebrow mb-3">Seleccionados</div>
            <h2 className="text-section">Destacados</h2>
          </div>
          <Link
            to="/mujer"
            className="group hidden items-center gap-2 text-sm font-semibold text-primary transition-opacity hover:opacity-80 sm:inline-flex"
          >
            Ver todo
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
          </Link>
        </div>

        <div className="grid grid-cols-2 gap-6 md:grid-cols-4">
          {products === null
            ? Array.from({ length: 8 }).map((_, i) => (
                <ProductCardSkeleton key={i} />
              ))
            : products.length === 0
              ? (
                  <EmptyFeatured />
                )
              : products.map((p) => <ProductCard key={p.id} product={p} />)}
        </div>
      </div>
    </section>
  );
}

function EmptyFeatured() {
  return (
    <div className="col-span-full rounded-md border border-dashed border-border py-12 text-center text-sm text-muted-foreground">
      No pudimos cargar los productos destacados. Intenta de nuevo en un momento.
    </div>
  );
}

// --- Use cases -------------------------------------------------------------

function UseCases() {
  return (
    <section className={cn("bg-muted/40 py-20 md:py-28")}>
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-10 flex items-end justify-between gap-6">
          <div>
            <div className="text-eyebrow mb-3">Encuentra los ideales</div>
            <h2 className="text-section">Explora por uso</h2>
          </div>
          <Link
            to="/uso"
            className="group hidden items-center gap-2 text-sm font-semibold text-primary transition-opacity hover:opacity-80 sm:inline-flex"
          >
            Ver todos
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
          </Link>
        </div>
        <UseMenu variant="page" />
      </div>
    </section>
  );
}
