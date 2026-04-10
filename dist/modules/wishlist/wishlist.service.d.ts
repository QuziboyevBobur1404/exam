import { Wishlist } from "../../database/models/wishlist.model.js";
import { WishlistItem } from "../../database/models/wishlist-item.model.js";
export declare const getWishlist: (userId: number) => Promise<Wishlist>;
export declare const addToWishlist: (userId: number, productId: number) => Promise<WishlistItem>;
export declare const removeFromWishlist: (userId: number, productId: number) => Promise<void>;
export declare const moveAllToCart: (userId: number) => Promise<void>;
