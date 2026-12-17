import type { Product } from "@/app/types/products";
import ProductDetailClient from "@/app/components/ProductDetailClient";
import { API_URL } from "@/app/lib/api";
import { notFound } from "next/navigation";
import { Suspense } from "react";

//==============================
//         Data type
//==============================

type Props = {
    params: Promise<{ id: string}>;
};

//==============================
//   Product Page Component
//==============================
// -->The structure was created by me. The tailwind classes were inserted by Codex

export default function ProductPage({ params }: Props) {
    return (
        <Suspense fallback={
            <main className="mx-auto w-full max-w-[82rem] px-4 sm:px-8 lg:px-12 grid gap-4 py-5 pb-12 sm:gap-5 sm:py-8 sm:pb-16">
                <p className="market-status" role="status">Loading product details…</p>
            </main>
        }>
            <ProductDetails params={params} />
        </Suspense>
    )
}

//==============================
// Product Details Server Component
//==============================
async function ProductDetails({ params }: Props) {
    const {id} = await params;
    
    const response = await fetch(
        `${API_URL}/products/${id}`
    );

    if (response.status === 404) {
        notFound();
    }

    if (!response.ok) {
        throw new Error("Error loading product.");
    }

    const product: Product = await response.json();

    return <ProductDetailClient key={product.id} product={product} />;
}
