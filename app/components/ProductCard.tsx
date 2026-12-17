import Link from "next/link";
import Image from "next/image";
import type { Product } from "@/app/types/products";

//==============================
//         Data types
//==============================

type ProductCardProps = {
    product: Product;
};

//==============================
//   Product Card Component
//==============================

export default function ProductCard({ product } : ProductCardProps) {
    return (
        <article className="min-w-0 overflow-hidden rounded-2xl border border-market-line bg-market-surface hover:border-market-field motion-safe:transition-colors">
            <Link className="flex h-full flex-col focus-visible:-outline-offset-3" href={`/products/${product.id}`}>
                <div className="relative aspect-[5/4] w-full bg-market-sand">
                    {product.thumbnail && (
                        <Image
                            className="object-contain p-3 sm:p-5"
                            src={product.thumbnail}
                            alt=""
                            fill
                            sizes="(max-width: 351px) 92vw, (max-width: 767px) 46vw, (max-width: 1023px) 30vw, (max-width: 1312px) 23vw, 290px"
                        />
                    )}
                </div>
                <div className="flex flex-1 flex-col items-start gap-1.5 p-3 sm:p-4">
                    <p className="text-xs font-semibold tracking-wide text-market-muted capitalize">{product.category.replaceAll("-", " ")}</p>
                    <h3 className="text-sm leading-snug font-semibold wrap-anywhere sm:text-base">{product.title}</h3>
                    <p className="mt-auto pt-2 text-base font-bold tabular-nums sm:text-lg">${product.price.toFixed(2)}</p>
                    <div className="mt-1 flex w-full flex-wrap items-center justify-between gap-x-2 gap-y-0.5 border-t border-market-line pt-2 text-xs">
                        <span className="text-market-muted">{product.stock > 0 ? `${product.stock} in stock` : "Out of stock"}</span>
                        <span className="font-semibold text-market-olive">View details <span aria-hidden="true">→</span></span>
                    </div>
                </div>
            </Link>
        </article>
    );
}
