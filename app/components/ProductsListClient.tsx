"use client";
import ProductCard from "./ProductCard";
import { useState, useMemo, useEffect } from "react";
import type { Product, ProductsResponse } from "@/app/types/products";
import { API_URL } from "../lib/api";
import { useProductChange } from "../context/ProductChangesContext";

//==============================
//         Data type 
//==============================

type Props = {
    initialProducts: Product[];
}

//==============================
//    Product List Component
//==============================
export default function ProductsListClient({ initialProducts }: Props) {
    const [products, setProducts] = useState<Product[]>(initialProducts);
    const [search, setSearch] = useState("");
    const [category, setCategory] = useState("");
    const [minPrice, setMinPrice] = useState("");
    const [maxPrice, setMaxPrice] = useState("");
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);
    const [hasInteracted, setHasInteracted] = useState(false);
    const {changes} = useProductChange();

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

    const visibleProducts = useMemo(() => {
        return products.map(product => {
            const change = changes[product.id];

            return change === undefined ? product : change
        }).filter((product): product is Product => product !== null);
    }, [products, changes]);

    //Product filters
    const filteredProducts = useMemo(()=> {
        return visibleProducts.filter(product => {
            const matchesSeatch = product.title.toLowerCase().includes(search.toLowerCase().trim());
            const matchesCategory = category === "" || product.category === category;
            const matchesMinPrice = minPrice === "" || product.price >= Number(minPrice);
            const matchesMaxPrice = maxPrice === "" || product.price <= Number(maxPrice);

            return matchesSeatch && matchesCategory && matchesMinPrice && matchesMaxPrice;
        });
    }, [visibleProducts, search, category, minPrice, maxPrice]);
    return (
        <section className="min-h-dvh scroll-mt-5 pt-8 sm:pt-11" id="catalog" aria-labelledby="catalog-title">
            <div className="mb-4 flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
                <h2 className="font-market-display text-3xl leading-tight tracking-tight sm:text-4xl" id="catalog-title">Products</h2>
                {!loading && !error && (
                    <p className="text-sm text-market-muted" role="status">
                        {filteredProducts.length} {filteredProducts.length === 1 ? "product" : "products"}
                    </p>
                )}
            </div>

            <fieldset className="mb-6 grid min-w-0 grid-cols-2 gap-3 rounded-2xl border border-market-line bg-market-surface p-3 sm:p-4 lg:grid-cols-[minmax(0,2fr)_minmax(0,1.25fr)_minmax(0,.8fr)_minmax(0,.8fr)]">
                <legend className="sr-only">Filter products</legend>
                <label className="market-field col-span-2 md:col-span-1">
                    Search
                    <input
                        type="search"
                        placeholder="Search by name"
                        value={search}
                        onChange={event => {
                            setSearch(event.target.value);
                            setHasInteracted(true);
                            setLoading(true);
                            setError(null);
                        }}
                    />
                </label>
                <label className="market-field col-span-2 md:col-span-1">
                    Category
                    <select
                        value={category}
                        onChange={event => {
                            setCategory(event.target.value);
                            setHasInteracted(true);
                            setLoading(true);
                            setError(null);
                        }}
                    >
                        <option value="">All categories</option>
                        <option value="beauty">Beauty</option>
                        <option value="fragrances">Fragrances</option>
                        <option value="furniture">Furniture</option>
                        <option value="groceries">Groceries</option>
                    </select>
                </label>
                <label className="market-field">
                    Min price
                    <input
                        type="number"
                        min="0"
                        step="0.01"
                        placeholder="No minimum"
                        value={minPrice}
                        onChange={event => {
                            setMinPrice(event.target.value);
                            setHasInteracted(true);
                            setLoading(true);
                            setError(null);
                        }}
                    />
                </label>
                <label className="market-field">
                    Max price
                    <input
                        type="number"
                        min="0"
                        step="0.01"
                        placeholder="No maximum"
                        value={maxPrice}
                        onChange={event => {
                            setMaxPrice(event.target.value);
                            setHasInteracted(true);
                            setLoading(true);
                            setError(null);
                        }}
                    />
                </label>
            </fieldset>

            {loading && <p className="market-status" role="status">Loading products…</p>}
            {error && <p className="market-status border-market-clay/35 bg-market-clay-soft text-market-clay" role="alert">{error}</p>}
            {!loading && !error && (
                filteredProducts.length ? (
                    <div className="grid grid-cols-1 gap-3 min-[22rem]:grid-cols-2 sm:gap-5 md:grid-cols-3 lg:grid-cols-4">
                        {filteredProducts.map(product => <ProductCard key={product.id} product={product} />)}
                    </div>
                ) : (
                    <p className="market-status">No products match your filters.</p>
                )
            )}
        </section>
    );
}
