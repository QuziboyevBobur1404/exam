import { Model } from "sequelize";
export declare class Product extends Model {
    name: string;
    description: string;
    price: number;
    old_price: number;
    rating: number;
    review_count: number;
    is_new: boolean;
    discount: number;
    image: string;
    category_id: number;
}
