import type { Product } from "@/app/types/products";
import { API_URL } from "@/app/lib/api";
import { notFound } from "next/navigation";
import Image from "next/image";
import { Suspense } from "react";

type Props = {
    params: Promise<{ id: string}>;
};

export default function ProductPage({ params }: Props) {
    return (
        <Suspense fallback={<p>Loading product details...</p>}>
            <ProductDetails params={params} />
        </Suspense>
    )
}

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

    return (
        <main>
            <h1>{product.title}</h1>
            <p>{product.description}</p>
            <p>{product.category}</p>
            <p>{product.price}</p>
            <p>{product.rating}</p>
            <p>{product.stock}</p>
            <Image
                src={product.thumbnail}
                alt={product.title}
                width={300}
                height={300}
            />
        </main>
    )


}