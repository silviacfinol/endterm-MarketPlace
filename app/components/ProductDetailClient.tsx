'use client';

import { useAuth } from "../context/AuthContext";
import { useState, type SubmitEvent } from "react";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import type { Product } from "../types/products";
import { API_URL } from "../lib/api";
import { useProductChange } from "../context/ProductChangesContext";

//==============================
//       Price formatter 
//==============================

// This variable was created using Codex. 
const priceFormatter = new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "EUR",
});

//==============================
//         Data types 
//==============================
type Props = {
    product: Product;
}

//==============================
//   Product Detail Component
//==============================
// -->Part of this function was coded and debugged using Codex //
export default function ProductDetailClient({product}: Props) {
    // Authentication and product changes
    const { state } = useAuth();
    const { changes, updateProduct, deleteProduct } = useProductChange();
    
    // Current product and form state
    const currentProduct = changes[product.id] ?? product;
    const [title, setTitle] = useState(currentProduct.title);
    const [price, setPrice] = useState(String(currentProduct.price));
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');
    const [message, setMessage] = useState('');

    // Navigation
    const router = useRouter();

    // Update product
    async function handleUpdate(event: SubmitEvent<HTMLFormElement>) {
        event.preventDefault();
        if (!state.isAuthenticated || !state.token || loading) return;

        setError('');
        setMessage('');
        const nextTitle = title.trim();
        const nextPrice = Number(price);
        if (!nextTitle || !price.trim() || !Number.isFinite(nextPrice) || nextPrice < 0) {
            setError("Enter valid product details");
            return;
        }
        setLoading(true);
        try {
            const response = await fetch(`${API_URL}/products/${currentProduct.id}`, {
                method: "PUT",
                headers: {
                    "Content-Type": "application/json",
                    Authorization: `Bearer ${state.token}`
                }, 
                body: JSON.stringify({
                    title: nextTitle,
                    price: nextPrice
                })
            });
            if (!response.ok) {
                throw new Error("Error updating product");
            }

            const updatedProduct: Pick<Product, "title" | "price"> = await response.json();
                
            const newProduct: Product = {
                ...currentProduct,
                title: updatedProduct.title,
                price: updatedProduct.price,

            };

            updateProduct(newProduct);

                setTitle(updatedProduct.title);
                setPrice(String(updatedProduct.price));
                setMessage("Product updated successfully.");
            } catch (error) { 
                setError(
                    error instanceof Error ? error.message : "Unknown error"
                );
            } finally {
                setLoading(false);
        }
    }
    
    // Delete product
    async function handleDelete() {
        if (!state.isAuthenticated || !state.token || loading) return; 
        
        if(!window.confirm("Are you sure you want to delete this product?")) return;
        
        setLoading(true);
        setError('');
        setMessage('');
        try {
            const response = await fetch(
                `${API_URL}/products/${product.id}`, 
                {
                    method: "DELETE",
                    headers: {
                        Authorization: `Bearer ${state.token}`
                    }
                }
            );

            if (!response.ok) {
                throw new Error("Error deleting product");
            }

            deleteProduct(currentProduct.id);
            router.push("/");
        } catch (err) {
            setError(
                err instanceof Error
                    ? err.message
                    : "Unknown error"
            );
        } finally {
            setLoading(false);
        }
    }
    
    // Deleted product view
    if(changes[product.id] === null) {
        return (
            <main className="mx-auto max-w-5xl p-8 text-center">
                <h1 className="text-2xl font-bold">Product no longer available.</h1>
                <p className="my-4">This product has been deleted.</p>
                <Link href="/#catalog" className="market-button">Back to catalog</Link>
            </main>
        )
    }

    return (
        <main className="mx-auto w-full max-w-[82rem] px-4 sm:px-8 lg:px-12 grid gap-4 py-5 pb-12 sm:gap-5 sm:py-8 sm:pb-16">
            <Link href="/#catalog" className="inline-flex min-h-11 items-center gap-2 font-medium text-market-muted hover:text-market-ink w-fit text-sm">
                <span aria-hidden="true">←</span> Back to catalog
            </Link>

            <article className="grid overflow-hidden rounded-3xl border border-market-line bg-market-surface md:grid-cols-2">
                <div className="grid min-h-56 place-items-center bg-market-sand p-6 sm:min-h-72 md:min-h-96">
                    <Image
                        className="h-auto w-full max-w-80 object-contain"
                        src={currentProduct.thumbnail}
                        alt={currentProduct.title}
                        width={300}
                        height={300}
                    />
                </div>

                <div className="grid content-center gap-3 p-5 wrap-anywhere sm:p-8 lg:p-11">
                    <p className="text-xs font-semibold tracking-wide text-market-muted capitalize">{currentProduct.category.replaceAll("-", " ")}</p>
                    <h1 className="font-market-display text-3xl leading-tight tracking-tight sm:text-4xl">{currentProduct.title}</h1>
                    <p className="text-2xl font-bold tabular-nums">{priceFormatter.format(currentProduct.price)}</p>
                    <p className="max-w-prose leading-relaxed text-market-muted">{currentProduct.description}</p>
                    <dl className="mt-3 grid grid-cols-2 gap-4 border-t border-market-line pt-4 text-sm">
                        <div>
                            <dt>Rating</dt>
                            <dd>{currentProduct.rating} / 5</dd>
                        </div>
                        <div>
                            <dt>Availability</dt>
                            <dd>{currentProduct.stock > 0 ? `${currentProduct.stock} in stock` : "Out of stock"}</dd>
                        </div>
                    </dl>
                </div>
            </article>

            {state.isAuthenticated && (
                <section className="rounded-2xl border border-market-line bg-market-surface p-5 sm:p-7" aria-labelledby="edit-product-title">
                    <h2 className="mb-4 font-market-display text-2xl tracking-tight" id="edit-product-title">Edit product</h2>
                    <form className="grid gap-4 sm:grid-cols-[minmax(0,2fr)_minmax(0,1fr)]" onSubmit={handleUpdate}>
                        <label className="market-field">
                            Title
                            <input
                                value={title}
                                onChange={event => setTitle(event.target.value)}
                                disabled={loading}
                                required
                            />
                        </label>
                        <label className="market-field">
                            Price
                            <input
                                type="number"
                                min="0"
                                step="any"
                                value={price}
                                onChange={event => setPrice(event.target.value)}
                                disabled={loading}
                                required
                            />
                        </label>
                        <div className="flex flex-wrap gap-2 sm:col-span-2">
                            <button className="market-button" type="submit" disabled={loading}>
                                Save changes
                            </button>
                            <button className="market-button market-button-danger" type="button" disabled={loading} onClick={handleDelete}>
                                Delete product
                            </button>
                        </div>
                    </form>
                    {error && <p className="market-status mt-4 border-market-clay/35 bg-market-clay-soft text-market-clay" role="alert">{error}</p>}
                    {message && <p className="market-status mt-4 bg-market-sage text-market-ink" role="status">{message}</p>}
                </section>
            )}
        </main>
    );
}

