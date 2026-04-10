import { Category } from "../../database/models/category.model.js";
export declare const getAllCategories: () => Promise<Category[]>;
export declare const createCategory: (data: any) => Promise<Category>;
export declare const updateCategory: (id: number, data: any) => Promise<Category>;
export declare const deleteCategory: (id: number) => Promise<void>;
