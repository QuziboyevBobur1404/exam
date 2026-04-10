import { Cart } from "../../database/models/cart.model.js";
import { CartItem } from "../../database/models/cart-item.model.js";
export declare const getCart: (userId: number) => Promise<Cart>;
export declare const addToCart: (userId: number, productId: number) => Promise<CartItem>;
export declare const updateQuantity: (itemId: number, quantity: number) => Promise<CartItem>;
export declare const removeItem: (itemId: number) => Promise<void>;
export declare const clearCart: (userId: number) => Promise<void>;
