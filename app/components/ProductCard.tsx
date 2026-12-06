import Link from "next/link";
import { Product } from "@/app/types/products";

type ProductCardProps = {
    product: Product;
};

export default function ProductCard({ product } : ProductCardProps) {
    return (
        <article>
            <h2>{product.title}</h2>
            <p>Category: {product.category}</p>
            <p>Price: ${product.price}</p>
            <p>Stock: {product.stock}</p>
            <Link href={`/products/${product.id}`}>View details </Link>
        </article>
    );
}
