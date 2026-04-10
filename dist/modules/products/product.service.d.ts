import { Product } from "../../database/models/product.model.js";
export declare const getAllProducts: (query: any) => Promise<{
    rows: Product[];
    count: number;
}>;
export declare const getFlashSales: () => Promise<Product[]>;
export declare const getBestSelling: () => Promise<Product[]>;
export declare const getProductById: (id: number) => Promise<Product>;
export declare const createProduct: (data: any) => Promise<Product>;
export declare const updateProduct: (id: number, data: any) => Promise<Product>;
export declare const deleteProduct: (id: number) => Promise<void>;
