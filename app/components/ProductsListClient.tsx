"use client";
import ProductCard from "./ProductCard";
import { useState, useMemo, useEffect } from "react";
import type { Product, ProductsResponse } from "@/app/types/products";
import { API_URL } from "../lib/api";

type Props = {
    initialProducts: Product[];
}

export default function ProductsListClient({ initialProducts }: Props) {
    const [products, setProducts] = useState<Product[]>(initialProducts);
    const [search, setSearch] = useState("");
    const [category, setCategory] = useState("");
    const [minPrice, setMinPrice] = useState("");
    const [maxPrice, setMaxPrice] = useState("");
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);
    const [hasInteracted, setHasInteracted] = useState(false);

    useEffect(()=> {
        if(!hasInteracted) return;

        const controller = new AbortController();

        async function loadProducts(){
            try {
                const hasFilters =
                    search !== "" || category !== "" || minPrice !== "" || maxPrice !=="";
                
                const limit = hasFilters ? 0 : 30;

                const response = await fetch(
                    `${API_URL}/products?limit=${limit}`,
                    {signal : controller.signal}
                );

                if (!response.ok) {
                    throw new Error("Error loading products");
                }

                const data : ProductsResponse =
                    await response.json();
                
                if (!controller.signal.aborted) {
                    setProducts(data.products);
                }
            } catch (error) {
                if (!controller.signal.aborted) {
                    setError(
                        error instanceof Error ? error.message : "Unknown error"
                    );
                }
            } finally {
                if (!controller.signal.aborted) {
                    setLoading(false);
                }
            }
        }

        const timer = setTimeout(loadProducts, 350);

        return () => {
            clearTimeout(timer);
            controller.abort();
        }
    }, [search, category, minPrice, maxPrice, hasInteracted]);

    //product filter
    const filteredProducts = useMemo(()=> {
        return products.filter(product => {
            const matchesSeatch = product.title.toLowerCase().includes(search.toLowerCase().trim());
            const matchesCategory = category === "" || product.category === category;
            const matchesMinPrice = minPrice === "" || product.price >= Number(minPrice);
            const matchesMaxPrice = maxPrice === "" || product.price <= Number(maxPrice);

            return matchesSeatch && matchesCategory && matchesMinPrice && matchesMaxPrice;
        });
    }, [products, search, category, minPrice, maxPrice]);
    return (
        <section>
            <input 
                type="text"
                placeholder="Search products"
                value={search}
                onChange={(event) => {
                    setSearch(event.target.value);
                    setHasInteracted(true);
                    setLoading(true);
                    setError(null);
                }}
            />
            <p>You are searching for: {search}</p>
            <select 
                value={category}
                onChange={event => {
                    setCategory(event.target.value);
                    setHasInteracted(true);
                    setLoading(true);
                    setError(null);
                    }}>
                <option value="">All categories</option>
                <option value="beauty">Beauty</option>
                <option value="fragrances">Fragrances</option>
                <option value="furniture">Furniture</option>
            </select>
            <input 
                type="number"
                min="0"
                placeholder="Minimum price"
                value={minPrice}
                onChange={event => {
                    setMinPrice(event.target.value);
                    setHasInteracted(true);
                    setLoading(true);
                    setError(null);
                    }}
            />
            <input
                type="number"
                max="0"
                placeholder="Maximum price"
                value={maxPrice}
                onChange={event => {
                    setMaxPrice(event.target.value);
                    setHasInteracted(true);
                    setLoading(true);
                    setError(null);
                    }}
            />

            {loading && <p>Loading products...</p>}

            {error && <p>{error}</p>}

            {!loading && !error && filteredProducts.map((product) => (
                <ProductCard key={product.id} product={product} />
            ))}
        </section>
    );
}