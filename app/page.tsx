import type { ProductsResponse } from "@/app/types/products";
import ProductsListClient from "@/app/components/ProductsListClient";
import { API_URL } from "@/app/lib/api";
import { Suspense } from "react";

export default async function Home() {
  const response = await fetch(`${API_URL}/products?limit=30`, { next: { revalidate: 60 }});

  if (!response.ok) {
    throw new Error("Error loading products");
  }

    return (
      <main>
        <h1>MarketLens</h1>
        <Suspense fallback={<p>Loading products...</p>}>
          <CatalogProducts />
        </Suspense>
      </main> 
    );
}

async function CatalogProducts() {
  const response = await fetch(`${API_URL}/products?limit=30`, { next: { revalidate: 60 }});

  if (!response.ok) {
    throw new Error ("Error loading products.");
  }

  const data: ProductsResponse = await response.json();

  return <ProductsListClient initialProducts={data.products} />;

}