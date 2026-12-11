'use client';

import { useAuth } from "../context/AuthContext";
import { useState, type SubmitEvent } from "react";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import type { Product } from "../types/products";
import { API_URL } from "../lib/api";
import styles from "./ProductDetailClient.module.css";

const priceFormatter = new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
});

type Props = {
    product: Product;
}
// Part of this function was coded and debugged using Codex //
export default function ProductDetailClient({product}: Props) {
    const { state } = useAuth();
    
    const [currentProduct, setCurrentProduct] = useState<Product>(product);
    const [title, setTitle] = useState(product.title);
    const [price, setPrice] = useState(String(product.price));
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');
    const [message, setMessage] = useState('');

    const router = useRouter();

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
            setCurrentProduct(previous => ({
                ...previous,
                title: updatedProduct.title,
                price: updatedProduct.price,
            }));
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
    
    return (
        <main className={styles.page}>
            <Link href="/" className={styles.backLink}>
                <span aria-hidden="true">←</span> Back to catalog
            </Link>

            <article className={styles.product}>
                <div className={styles.media}>
                    <Image
                        className={styles.thumbnail}
                        src={currentProduct.thumbnail}
                        alt={currentProduct.title}
                        width={300}
                        height={300}
                    />
                </div>

                <div className={styles.summary}>
                    <p className={styles.category}>{currentProduct.category.replaceAll("-", " ")}</p>
                    <h1>{currentProduct.title}</h1>
                    <p className={styles.price}>{priceFormatter.format(currentProduct.price)}</p>
                    <p className={styles.description}>{currentProduct.description}</p>
                    <dl className={styles.facts}>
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
                <section className={styles.editor} aria-labelledby="edit-product-title">
                    <h2 id="edit-product-title">Edit product</h2>
                    <form className={styles.form} onSubmit={handleUpdate}>
                        <label className={styles.field}>
                            Title
                            <input
                                value={title}
                                onChange={event => setTitle(event.target.value)}
                                disabled={loading}
                                required
                            />
                        </label>
                        <label className={styles.field}>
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
                        <div className={styles.actions}>
                            <button className={styles.save} type="submit" disabled={loading}>
                                Save changes
                            </button>
                            <button className={styles.delete} type="button" disabled={loading} onClick={handleDelete}>
                                Delete product
                            </button>
                        </div>
                    </form>
                    {error && <p className={styles.error} role="alert">{error}</p>}
                    {message && <p className={styles.success} role="status">{message}</p>}
                </section>
            )}
        </main>
    );
}

