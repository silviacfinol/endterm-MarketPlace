import ProductCard from "./ProductCard";
import type { Product } from "@/app/types/products";

type Props = {
    initialProducts: Product[];
}

export default function ProductsListClient({ initialProducts }: Props) {
    return (
        <section>
            {initialProducts.map((product) => (
                <ProductCard key={product.id} product={product} />
            ))}
        </section>
    );
}