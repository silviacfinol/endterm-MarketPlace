import type { ProductsResponse } from "@/app/types/products";
import ProductsListClient from "@/app/components/ProductsListClient";
import { API_URL } from "@/app/lib/api";
import Image from "next/image";
import Link from "next/link";
import { Suspense } from "react";

export default function Home() {
    return (
        <main className="mx-auto w-full max-w-328 px-4 sm:px-8 lg:px-12 py-5 pb-12 sm:py-8 sm:pb-16">
            <Suspense fallback={<p className="market-status" role="status">Loading products…</p>}>
                <CatalogProducts />
            </Suspense>
        </main>
    );
}

async function CatalogProducts() {
    const response = await fetch(`${API_URL}/products?limit=30`, {
        next: { revalidate: 60 },
    });

    if (!response.ok) {
        throw new Error("Error loading products.");
    }

    const { products }: ProductsResponse = await response.json();
    const featured = products.find(product => product.category === "fragrances" && product.thumbnail)
        ?? products.find(product => product.thumbnail);

    return (
        <>
            <section className="grid items-center gap-5 rounded-3xl bg-market-sage px-6 py-7 sm:px-10 sm:py-8 md:grid-cols-[1.25fr_1fr] md:gap-8 lg:px-14" aria-labelledby="marketplace-title">
                <div>
                    <h1 className="max-w-[13ch] font-market-display text-[clamp(2.4rem,5.6vw,4.75rem)] leading-[1.04] tracking-tight text-balance" id="marketplace-title">The everyday marketplace.</h1>
                    <p className="mt-4 max-w-[35ch] text-sm leading-relaxed text-market-muted sm:text-base">Browse beauty, fragrance, furniture, and more.</p>
                    <a className="market-button mt-5" href="#catalog">
                        Browse products <span aria-hidden="true">↓</span>
                    </a>
                </div>
                {featured && (
                    <Link className="mx-auto flex w-full max-w-80 min-w-0 flex-col items-center rounded-2xl bg-market-surface/65 p-3 text-center hover:bg-market-surface motion-safe:transition-colors" href={`/products/${featured.id}`}>
                        <span className="relative block h-32 w-full sm:h-46">
                            <Image
                                className="object-contain p-3 sm:p-5"
                                src={featured.thumbnail}
                                alt=""
                                fill
                                sizes="(max-width: 380px) 70vw, 296px"
                                preload
                            />
                        </span>
                        <span className="inline-flex max-w-full items-center gap-2 pt-2 text-sm font-semibold">
                            {featured.title} <span aria-hidden="true">→</span>
                        </span>
                    </Link>
                )}
            </section>
            <ProductsListClient initialProducts={products} />
        </>
    );
}
