import { Model } from "sequelize";
export declare class OrderItem extends Model {
    order_id: number;
    product_id: number;
    quantity: number;
    price: number;
}
