export type Product = {
    id: number;
    title: string;
    category: string;
    price: number;
    rating: number;
    stock: number;
    description: string;
    thumbnail: string;
    images: string[];
};

export type ProductsResponse = {
    products: Product[];
    total: number;
    skip: number;
    limit: number;
}

