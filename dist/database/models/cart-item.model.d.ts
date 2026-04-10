import { Model } from "sequelize";
export declare class CartItem extends Model {
    cart_id: number;
    product_id: number;
    quantity: number;
}
