'use client';

import { createContext, useContext, useState } from "react";
import type { ReactNode } from "react";
import type { Product } from "../types/products";

//==============================
//         Data types
//==============================

type ProductChanges = Partial<Record<number, Product | null>>;

interface ProductChangesContextType {
    changes: ProductChanges;
    updateProduct: (product: Product) => void;
    deleteProduct: (id: number) => void;
}

//==============================
//      Product Context
//==============================

const ProductChangesContext = createContext<ProductChangesContextType | undefined>(undefined);

//==============================
//      Product Provider
//==============================

export function ProductChangesProvider({ children }: {children: ReactNode }) {
    const [changes, setChanges] = useState<ProductChanges>({});


    function updateProduct(product: Product) {
        setChanges(previous => ({ ...previous, [product.id]: product}));
    }

    function deleteProduct(id: number) {
        setChanges(previous=> ({
            ...previous, [id]: null
        }));
    }

    return (
        <ProductChangesContext.Provider
            value={{changes, updateProduct, deleteProduct}}>
                {children}
            </ProductChangesContext.Provider>
    );
}

//==============================
//        Custom Hook
//==============================

export function useProductChange() {
    const context = useContext(ProductChangesContext);
    if (!context) {
        throw new Error("useProductChanges must be used within ProductChangesProvider");
    }

    return context;
}