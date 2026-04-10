import { Order } from "../../database/models/order.model.js";
export declare const createOrder: (userId: number) => Promise<Order>;
export declare const getMyOrders: (userId: number) => Promise<Order[]>;
export declare const getOrderById: (id: number, userId: number) => Promise<Order>;
export declare const cancelOrder: (id: number, userId: number) => Promise<Order>;
export declare const updateOrderStatus: (id: number, status: string) => Promise<Order>;
