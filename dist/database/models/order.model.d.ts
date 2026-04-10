import { Model } from "sequelize";
export declare class Order extends Model {
    user_id: number;
    total_price: number;
    status: string;
}
